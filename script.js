// ═══════════════════════════════════════════════════════
//  PARADA — Ciclo Jurídico Inteligente
//  Modo Demo — sem conexão com Odoo
// ═══════════════════════════════════════════════════════

// ─── DADOS PRÉ-DEFINIDOS ──────────────────────────────
const ETAPAS = [
  {
    icone: '📥',
    label: 'Triagem & Cadastro',
    nome_acao: 'Triar cadastro',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo',       key: 'processo',          destaque: true },
        { label: 'Valor da Causa',        key: 'valor_causa' },
        { label: 'Data de Distribuição',  key: 'data_distribuicao' },
      ]},
      { grupo: 'CLASSIFICAÇÃO', itens: [
        { label: 'Objeto',        key: 'objeto' },
        { label: 'Assunto',       key: 'assunto' },
        { label: 'Tipo de Ação',  key: 'tipo_acao_id' },
        { label: 'Tem CITE?',     key: 'tem_cite' },
      ]},
      { grupo: 'LOCALIZAÇÃO', itens: [
        { label: 'Órgão',   key: 'orgao' },
        { label: 'Vara',    key: 'vara' },
        { label: 'Comarca', key: 'comarca' },
        { label: 'Estado',  key: 'estado' },
      ]},
      { grupo: 'RESUMO', itens: [
        { label: 'Breve Relato', key: 'resumo' },
        { label: 'Provas necessárias', key: 'provas_necessarias' },
      ]},
    ],
    casos: [
      {
        processo: '0801306-07.2026.8.18.0026',
        state: 'open',
        resumo: 'A autora alega que o banco réu providenciou a Reserva de Margem Consignável e enviou um cartão de crédito sem solicitação, reduzindo sua margem de empréstimo consignado e impondo restrições. A autora nunca formalizou contrato de empréstimo consignado com o banco réu e busca a declaração de inexistência de débito, restituição em dobro dos descontos realizados e indenização por danos morais.',
        valor_causa: 'R$ 25.000,00',
        data_distribuicao: '05/03/2026',
        objeto: 'Cartão benefício',
        assunto: 'Produto/serviço não solicitado',
        tipo_acao_id: 'Indenizatória',
        tem_cite: 'Não',
        orgao: 'Foro',
        vara: 'Vara Cível',
        comarca: 'Campo Maior',
        estado: 'PI',
        provas_necessarias: `📌 Pedido do autor: Pagamento de indenização por danos materiais
Causa de pedir: Alegação de que o réu causou danos ao veículo do autor em um acidente de trânsito

• Fato controvertido: Ocorrência do acidente de trânsito
  – Documento soberano: Boletim de Ocorrência do acidente (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — Documento que comprova a ocorrência do acidente e as circunstâncias relatadas

• Fato controvertido: Responsabilidade do réu pelo acidente
  – Documento soberano: Laudo pericial de trânsito (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — Documento técnico que pode esclarecer a dinâmica do acidente e a responsabilidade

Risco sem documentação: alto — A ausência do laudo pericial compromete a defesa quanto à responsabilidade do réu

🔎 Conclusão estratégica:
A improcedência total depende da apresentação de prova técnica que demonstre a ausência de responsabilidade do réu pelo acidente.

📂 Documentos críticos faltantes:
• Laudo pericial de trânsito`,
      },
      {
        processo: '5005789-77.2026.8.01.0001',
        state: 'open',
        resumo: 'O autor alega ser cliente do réu desde 2013 e que foi surpreendido por uma cobrança indevida no valor de R$2.015,45, superior ao valor que comumente paga. Tentou resolver a questão com o banco, mas sem sucesso. O autor busca indenização por danos morais e a exclusão de seu nome do cadastro de inadimplentes, além de outras medidas.',
        valor_causa: 'R$ 10.000,00',
        data_distribuicao: '06/03/2026',
        objeto: 'Cartão de crédito',
        assunto: 'Pgto/amortiz/diverg/duplic/não processado/provisão',
        orgao: 'Foro',
        vara: 'Juizado Especial Cível',
        comarca: 'Rio Branco',
        estado: 'AC',
        provas_necessarias: `Pedido do autor: Pagamento de indenização por danos materiais
Causa de pedir: Alegação de que o réu causou danos ao veículo do autor em um acidente de trânsito

• Fato controvertido: Ocorrência do acidente de trânsito
  – Documento soberano: Boletim de Ocorrência do acidente (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — Documento comprova a ocorrência do acidente e as circunstâncias relatadas
• Fato controvertido: Responsabilidade do réu pelo acidente
  – Documento soberano: Laudo pericial de trânsito (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — Laudo técnico que analisa a dinâmica do acidente e atribui responsabilidade

Risco sem documentação: alto — A ausência de documentos que comprovem a dinâmica e responsabilidade pelo acidente compromete a defesa

🔎 Conclusão estratégica:
A defesa depende da apresentação de documentos que comprovem a inexistência de responsabilidade do réu no acidente

📂 Documentos críticos faltantes:
• Boletim de Ocorrência do acidente
• Laudo pericial de trânsito`,
      },
      {
        processo: '1002537-90.2026.8.13.0231',
        state: 'open',
        resumo: `A parte Autora celebrou com junto à Instituição Ré, GARANTIDO POR ALIENAÇÃO FIDUCIÁRIA. Assim, diante da impossibilidade de seguir honrando com suas prestações, pois esgotados os seus recursos, a parte Autora tentou renegociar a dívida para fins de reduzir o valor das prestações, sem sucesso, entretanto, como (até então) as prestações estavam em dia, o Banco não fez nenhuma negociação.
        Sem negociação com a instituição financeira a parte Autora procurou ajuda profissional. Após uma rápida análise à documentação recebida a parte Autora descobriu que sua conta estava excessivamente onerada de juros extorsivos, taxas abusivas e unilaterais, motivando a presente ação.`,
        valor_causa: 'R$ 68.014,46',
        data_distribuicao: '09/03/2026',
        objeto: 'Cdc - veículos',
        assunto: 'Revisão - discussão de juros / cláusulas contratuais/ tarifas',
        orgao: 'Foro',
        vara: 'Vara Cível',
        comarca: 'Ribeirão das Neves',
        estado: 'MG',
        provas_necessarias: `Pedido do autor: Pagamento de indenização por danos materiais
Causa de pedir: Alegação de defeito em produto adquirido

• Fato controvertido: Existência de defeito no produto
  – Documento soberano: Laudo técnico de avaliação do produto (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — O laudo técnico é necessário para comprovar a existência ou não do defeito alegado no produto.
• Fato controvertido: Relação de consumo entre as partes
  – Documento soberano: Nota fiscal de compra do produto (XXX – NÃO IDENTIFICADO NO DOCUMENTO) — A nota fiscal comprova a relação de consumo entre as partes.

Risco sem documentação: alto — A ausência do laudo técnico compromete a defesa quanto à inexistência de defeito no produto.

🔎 Conclusão estratégica:
A improcedência total depende da apresentação de laudo técnico que comprove a inexistência de defeito no produto.

📂 Documentos críticos faltantes:
• Laudo técnico de avaliação do produto`,
      },
    ],
  },
  {
    icone: '🎙️',
    label: 'Transcrição de Áudio',
    nome_acao: 'Transcrição de áudio',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },
      ]},
      { grupo: 'AUDIÊNCIA', itens: [
        { label: 'Link do Áudio',      key: 'link_audio' },
      ]},
      
      { grupo: 'TRANSCRIÇÃO', itens: [
        { label: 'Resumo do Áudio', key: 'resumo' },
        { label: 'Análise do Conteúdo', key: 'analise' },
      ]},
    ],
    casos: [
      {
        processo: '5005789-77.2026.8.01.0001',
        state: 'open',
        resumo: `Aqui está a transcrição detalhada do áudio, com identificação dos falantes:

        -Falantes:
        - Interrogador:Voz masculina que conduz a maior parte do interrogatório.
        - Depoente:Voz masculina, o senhor João Lucas, que está sendo questionado.
        - Advogada (Patrona):Voz feminina, que faz algumas perguntas e confirmações.

        ---

        00:00 [Interrogador] Tudo ok?
        00:01 [Depoente] Tudo ok.
        00:03 [Interrogador] Posso qualificar o senhor João Lucas, doutor?
        00:06 [Advogada (Patrona)] Por favor.
        00:08 [Depoente] Eu, João Lucas.
        00:09 [Interrogador] É, bom dia. O senhor nos ouve?
        00:11 [Depoente] Bom dia, ouço.
        00:13 [Interrogador] Por favor, o nome completo do senhor.
        00:16 [Depoente] João Lucas Correa de Araújo.
        00:18 [Depoente] Correa com dois "R"s mesmo.
        00:19 [Interrogador] Correa.
        00:20 [Depoente] É Correa, Correa de Araújo.
        00:24 [Interrogador] O CPF do senhor, por favor?
        00:26 [Depoente] 389
        00:29 [Depoente] 736
        00:32 [Depoente] 618
        00:35 [Depoente] 50.
        00:37 [Interrogador] Obrigado. A RG do senhor, por favor?
        00:40 [Depoente] 47
        00:42 [Depoente] 931
        00:45 [Depoente] 141
        00:47 [Depoente] Dígito 9.
        00:49 [Interrogador] O registro é pedido pelo estado de São Paulo?
        00:51 [Depoente] Isso, SSP, São Paulo.
        00:54 [Interrogador] Seu endereço, por favor?
        00:56 [Depoente] É, o CEP ou o nome da rua?
        00:59 [Interrogador] Nome da rua.
        01:00 [Depoente] Rua Montreal.
        01:03 [Interrogador] Monte-
        01:04 [Depoente] Montreal, Montreal. Montreal, como se fosse o nome da, isso.
        01:08 [Depoente] Número 159.
        01:12 [Depoente] Piracicaba.
        01:13 [Interrogador] Tem complemento?
        01:15 [Depoente] Não, é casa normal mesmo. É.
        01:17 [Interrogador] Tá, bairro.
        01:18 [Depoente] Bairro Água Branca.
        01:25 [Interrogador] Piracicaba.
        01:26 [Depoente] Piracicaba.
        01:39 [Interrogador] Tudo ok, doutor.
        01:42 [Advogada (Patrona)] Bom dia, senhor.
        01:45 [Advogada (Patrona)] João Lucas,
        01:49 [Advogada (Patrona)] eh, Correia de Araújo, é isso?
        01:53 [Depoente] Isso mesmo, bom dia, excelência.
        01:55 [Advogada (Patrona)] Tá, bom dia. Eu queria esclarecer ao senhor que o depoimento do senhor está sendo gravado e será juntado aos autos depois da sessão. Queria ainda esclarecer ao senhor que o senhor está aqui na condição de testemunha e, como tal, tem a obrigação de dizer a verdade sob pena de incorrer em crime de falso testemunho, que é punível com pena de prisão. Além disso, desde 11 de novembro de 2017, por força de alteração introduzida na CLT, a pessoa que depõe perante o juiz do trabalho na condição de testemunha, que mente ou omite fato que tenha conhecimento e lhe foi perguntado, se sujeita a uma multa que varia de mais de um até 10% do valor da causa, o que significa, no caso desse processo, uma multa que pode chegar a R$ 63.050 e 81 centavos. O senhor tem ciência disso e assume o compromisso de dizer a verdade?
        02:46 [Depoente] Sim, tenho ciência e assumo.
        02:48 [Advogada (Patrona)] O senhor tem alguma relação de parentesco, amizade íntima ou inimizade com o senhor Rodolfo Fuentes Zacarias ou com o Banco Santander Brasil SA ou o Santander Corretora de Câmbio e Valores Mobiliários Limitada?
        03:04 [Depoente] Não.
        03:05 [Advogada (Patrona)] Tem algum interesse que alguém ganhe ou perca essa ação? De alguma forma, o senhor se beneficia ou prejudica com o resultado desse processo ou com o teor do seu depoimento?
        03:13 [Depoente] Não.
        03:14 [Advogada (Patrona)] O senhor trabalha ou trabalhou em alguma dessas duas empresas que eu citei para o senhor?
        03:19 [Depoente] Eu trabalho na Santander Corretora e trabalhei também no Banco Santander.
        03:23 [Interrogador] Que trabalha na segunda reclamada e trabalhou na primeira reclamada. Até quando e de quando a quando?
        03:32 [Depoente] Eh, na primeira reclamada foi de outubro de 2018 até outubro de 2022. E na segunda reclamada, que é a Santander Corretora, de novembro de 2022 até agora. Tô atualmente.
        03:48 [Interrogador] Que na segunda reclamada de novembro de 2022 em diante. O, o senhor fazia o que lá no Banco Santander?
        04:01 [Depoente] No Banco Santander, que é a primeira reclamada, eu era, eh, ENS, que é o especialista de negócios e serviços. E depois fui...
        04:09 [Interrogador] Que no Banco Santander o depoente era ENS, especialista em negócios e serviços.
        04:19 [Depoente] Isso.
        04:20 [Depoente] Fui gerente, gerente Pessoa Jurídica.
        04:23 [Interrogador] Sim. Além de ter sido gerente Pessoa Jurídica. E na corretora?
        04:28 [Depoente] Na corretora eu fui team leader.
        04:32 [Interrogador] Que na corretora foi team leader. E atualmente é o que?
        04:37 [Depoente] Sou líder regional.
        04:39 [Interrogador] E atualmente é líder regional. O senhor chegou a trabalhar junto com a reclamante em algum período do seu contrato de trabalho?
        04:47 [Depoente] Eh, eu trabalhei dentro do mesmo time que o, na, na corretora, na Santander Corretora.
        04:53 [Interrogador] Que trabalhou com a reclamante dentro do mesmo time na Santander Corretora. Qual período?
        05:05 [Depoente] Eh, de, acho que entrou praticamente junto comigo, foi lá em novembro, outubro, novembro de 2022 até o momento da saída dele.
        05:13 [Interrogador] De novembro de 2022 aproximadamente até o momento da saída do reclamante, pois o reclamante entrou na corretora aproximadamente na mesma época que o depoente. É isso?
        05:31 [Depoente] Isso. Eh, só, eh, que assim, dentro do mesmo time, excelência, só que...
        05:36 [Depoente] vou tentar fazer uma analogia. Tem um líder regional, e eu tô dentro dessa mesma regional, dessa mesma estrutura dele. Eu trabalhei junto com ele dentro dessa mesma estrutura. Não era dentro do mesmo.
        05:45 [Interrogador] É o que está querendo dizer, como mesmo time, é que ambos eram subordinados ao mesmo gerente regional. É isso?
        05:54 [Depoente] Isso mesmo.
        05:55 [Interrogador] E o senhor atuava onde?
        05:57 [Depoente] Eu atuava em Piracicaba.
        05:59 [Interrogador] Atuando o depoente em Piracicaba e o reclamante em Sorocaba.
        06:06 [Depoente] Em Sorocaba.
        06:07 [Interrogador] E o reclamante em Sorocaba. Antes disso, o senhor teve algum contato, trabalhou com ele antes?
        06:13 [Depoente] Não, nunca trabalhei anteriormente.
        06:14 [Interrogador] Que antes disso nunca trabalhou com o reclamante.
        06:24 [Interrogador] O que é que foi prometido para o senhor quando o senhor saiu do banco para ir para a corretora?
        06:32 [Depoente] Eh, prometido, assim, em que sentido? Sentido profissional ou...
        06:36 [Interrogador] O que é que te levou a trocar de emprego? Normalmente as pessoas quando trocam de emprego é porque alguém oferece alguma coisa e a pessoa analisa que isso era melhor para ela. O que é que foi prometido?
        06:49 [Depoente] Foi, na verdade, a construção de um time do zero, né, a experiência na gestão de pessoas. E também em relação à parte financeira, a possibilidade de ganho maior do que eu ganhava anteriormente no Banco Santander.
        07:02 [Interrogador] Que o que foi oferecido para o depoente para ingresso na corretora foi a mudança para um time que estava se formando e a possibilidade de ganhos financeiros maiores. É isso?
        07:19 [Depoente] Isso mesmo.
        07:20 [Interrogador] O que é que te ofereceram em termos de ganhos? E qual era a condição de pagamento que te ofereceram?
        07:27 [Depoente] É, a, o modelo de trabalho da, do Banco Santander e da Santander Corretora e no cargo que eu fui, no caso, team leader é totalmente diferente. Porque é um modelo, eh, de trabalho externo, né? Então eu teria, eu teria um salário fixo, eh, eh, registrado em CLT de R$ 1.500.
        07:46 [Interrogador] Que na corretora o depoente, o senhor seria team leader, é isso?
        07:52 [Depoente] Team leader, isso.
        07:53 [Interrogador] O depoente seria team leader e teria um salário fixo de R$ 1.500, mais alguma coisa?
        08:03 [Depoente] É, é, o fixo mais os benefícios, né, o ticket, a parte de vale-alimentação e vale-refeição, que girava em torno...
        08:10 [Interrogador] Mais os benefícios, como ticket e vale-refeição.
        08:14 [Depoente] Aproximadamente R$ 1.500 também.
        08:16 [Interrogador] Que também ficavam em torno de R$ 1.500. E o que mais?
        08:21 [Depoente] É, a parte fixa é essa. Aí a parte variável que é o interessante, né, que seria uma parte, a, a maior atratividade.
        08:29 [Depoente] Sim. Aí eu teria uma, eu teria uma participação, eh, de toda a produtividade que eu fiz no período, que eu fiz, que eu faria no período...
        08:39 [Interrogador] Que a parte variável era uma participação de tudo o que fez no período, sim?
        08:49 [Depoente] Mais...
        08:51 [Interrogador] Mais...
        08:52 [Depoente] Mais o, um percentual do que o time produziu também.
        08:56 [Interrogador] Mais um percentual daquilo que o time produzia. É isso?
        09:02 [Depoente] Isso mesmo.
        09:04 [Interrogador] E como é que era o pagamento dessa variável?
        09:07 [Depoente] Esse pagamento, a, a parte fixa era mensal normalmente e a parte da remuneração variável era paga em, ela é paga em fevereiro e em setembro, né?
        09:16 [Depoente] Então, de 28...
        09:16 [Interrogador] Que a parcela fixa era paga mensalmente e a variável em fevereiro e setembro. É isso?
        09:25 [Depoente] Isso mesmo.
        09:28 [Interrogador] Eh...
        09:30 [Interrogador] Foi assegurado ao senhor algum pagamento mínimo de variável?
        09:36 [Depoente] Pagamento mínimo não, só que assim, tem um, é como a gente chama aqui, se você faz a manutenção da sua carteira de clientes,
        09:43 [Interrogador] Que não foi oferecido um pagamento mínimo de variável ao depoente. Mas foi informado que se fizesse a manutenção de sua carteira de clientes, sim?
        09:57 [Depoente] Teria um pagamento de R$ 33.000 no semestre.
        10:01 [Interrogador] Teria um pagamento de R$ 33.000 no semestre.
        10:07 [Depoente] Isso mesmo. Mais a parte...
        10:08 [Interrogador] E...
        10:09 [Depoente] Não, mais toda a parte aqui da remuneração variável, né?
        10:15 [Interrogador] Eh, o R$ 33.000, mais alguma coisa ou a variável...
        10:19 [Depoente] É, era um fixo, é.
        10:21 [Depoente] Não, é, isso, é, é, 33 mais a remuneração variável.
        10:26 [Interrogador] Mais a remuneração variável.
        10:29 [Depoente] Isso. Que é pago semestral também esse 33.
        10:31 [Interrogador] Que é pago semestral também.
        10:35 [Interrogador] E o que é que seria essa remuneração variável?
        10:39 [Depoente] Não, aí a remuneração variável é tudo que eu produzi, que eu produzia em relação a produtos, em relação a trazer recurso do cliente de...
        10:47 [Interrogador] É o que o senhor agregou à carteira que o senhor recebeu, é isso?
        10:49 [Depoente] Isso, isso.
        10:50 [Interrogador] Que a remuneração variável seria um, um percentual sobre o que agregou na carteira, é isso?
        11:02 [Depoente] Isso mesmo.
        11:03 [Interrogador] É isso? E, e o senhor recebi, e, e o senhor recebeu isso? Como é que ficou depois que o senhor entrou?
        11:09 [Depoente] Sim, normalmente.
        11:12 [Interrogador] Que recebeu normalmente.
        11:15 [Interrogador] Ah, ah, essa
        11:20 [Interrogador] remuneração
        11:24 [Interrogador] variável e semestral. É isso?
        11:26 [Depoente] Isso mesmo. O cálculo da remuneração variável, apesar de ser semestral, eu conseguia ter uma parcial mensal, tá? Então, por exemplo, tudo que eu produzia no mês...
        11:36 [Interrogador] Que embora o pagamento fosse semestral, o depoente conseguia ter uma prévia mensal da sua variável. É isso?
        11:49 [Depoente] Isso mesmo.
        11:51 [Depoente] Então, tudo que eu produzia...
        11:53 [Interrogador] Sim. E diz uma coisa. E o reclamante, o senhor sabe se o que foi prometido para ele era a mesma coisa?
        12:00 [Depoente] Sim, eh, a proposta é padrão. Eh, isso aí é um, é um contrato...
        12:04 [Interrogador] Que para o reclamante foi prometido a mesma coisa uma vez que a proposta era padrão. Tudo o que o senhor recebia, tanto de fixo quanto de variável, vinha discriminado no holerite?
        12:20 [Depoente] Sim, normal. Semestralmente vem discriminado no...
        12:23 [Interrogador] Que tudo o que recebia, tanto de fixo quanto de variável, vinha discriminado no holerite.
        12:39 [Interrogador] Ah...
        12:41 [Interrogador] O senhor sabe por que que o reclamante saiu da empresa?
        12:46 [Depoente] Não.
        12:47 [Interrogador] Que não sabe por que o reclamante saiu da empresa.
        12:55 [Depoente] É, o que eu sei é que ele saiu, aparentemente, foi para outro país trabalhar, não, não.
        13:00 [Interrogador] Que pelo que tem conhecimento, ele saiu da corretora para ir trabalhar em outro país. É isso?
        13:07 [Depoente] Isso mesmo. É, isso que eu tenho conhecimento que ele foi para Espanha.
        13:11 [Interrogador] Que pelo que tem conhecimento, o reclamante teria ido para a Espanha.
        13:15 [Depoente] Isso.
        13:16 [Interrogador] Diz uma, diz uma coisa para mim.
        13:19 [Interrogador] Eh, na corretora, o senhor e o reclamante trabalhavam, eh, remotamente, em home office, ou trabalhavam em algum escritório, alguma base da reclamada?
        13:31 [Depoente] Também remotamente e também na, na base da, ah, do nosso hub, né, de investimentos. Ass- Que é a parte remota.
        13:39 [Interrogador] Que na corretora, tanto trabalhavam remotamente em home office, quanto no hub da corretora. É isso?
        13:48 [Depoente] Isso mesmo. Eh, que como é...
        13:50 [Interrogador] O senhor tinha jornada de trabalho a cumprir? Como é que era isso?
        13:54 [Depoente] Não, não tem ponto. Não tinha ponto.
        13:56 [Interrogador] Que não tinha como ter jornada de trabalho a cumprir. Tinha controle de ponto?
        14:02 [Depoente] Não, não, não tem controle de ponto.
        14:04 [Interrogador] Que não tinha controle de ponto.
        14:13 [Advogada (Patrona)] Doutora, mais alguma questão?
        14:18 [Advogada (Patrona)] Sim, excelência. Eh, ele fazia o cronograma de visita de clientes dele, excelência?
        14:25 [Interrogador] Era o senhor que fazia seu cronograma de visitas aos clientes?
        14:29 [Depoente] Sim. Eu fazia.
        14:30 [Interrogador] Que era o depoente quem fazia seu cronograma de visitas aos clientes.
        14:38 [Interrogador] Sim, doutor.
        14:39 [Advogada (Patrona)] Qual era a média do valor da carteira que ele geria?
        14:43 [Interrogador] Qual era a média de, de valor da carteira que o senhor geria?
        14:48 [Depoente] A minha carteira particular como team leader, como líder, em torno de 40 milhões de reais.
        14:54 [Interrogador] Que a carteira que o depoente administrava como team leader era de 40 milhões de reais. É isso?
        15:04 [Depoente] Isso.
        15:06 [Interrogador] Pois não, doutor.
        15:07 [Advogada (Patrona)] Ele tem ciência de qual o valor da carteira do, do reclamante?
        15:11 [Interrogador] O senhor sabe o valor da carteira do reclamante?
        15:14 [Depoente] Não tenho ciência, porque as carteiras mudam.
        15:15 [Interrogador] Que não sabe o valor da carteira do reclamante.
        15:26 [Interrogador] Pois não, doutor.
        15:27 [Advogada (Patrona)] A carteira, essa carteira que, eh, eles, essa carteira tinha um gerente de contas?
        15:34 [Interrogador] Essa carteira tinha algum gerente de contas que ela é responsável?
        15:38 [Depoente] Sim, todos os clientes têm o gerente da conta que cuida da parte bancária e nós cuidamos, somos especialistas de investimentos, né, cuidamos da, da sua da.
        15:46 [Interrogador] Que essa carteira tinha um gerente de contas. Que toda, todos os clientes têm um gerente de contas que cuida da parte bancária e um team leader como é o caso do depoente e o reclamante que cuidavam da parte de investimentos. É isso que o senhor falou?
        16:12 [Depoente] Isso, isso.
        16:14 [Advogada (Patrona)] Mais alguma coisa, doutor?
        16:16 [Advogada (Patrona)] Ele usufruía de uma hora de intervalo, excelência, por dia?
        16:19 [Interrogador] O senhor tinha uma hora de intervalo?
        16:21 [Depoente] É, usufruía, que não, não tem controle de ponto, né, mas usufruía normalmente.
        16:26 [Interrogador] Que o depoente usufruía normalmente de uma hora de intervalo, mas não havia controle do ponto.
        16:36 [Advogada (Patrona)] Tá.
        16:37 [Advogada (Patrona)] Excelência, eu não tenho mais perguntas, só pela ordem, eu só gostaria de saber se o nome dele é Correa ou Correr mesmo. Não sei se é erro de...
        16:44 [Interrogador] É Correa mesmo, ele falou Correa.
        16:46 [Advogada (Patrona)] Corre? Ah, então tá bom, então tá Correa.
        16:48 [Depoente] Correa.
        16:48 [Advogada (Patrona)] Então tá bom. É só isso, excelência. Sem mais.
        16:51 [Interrogador] Doutor Luiz, mais alguma questão?
        16:53 [Advogada (Patrona)] Sim, excelência. Eh...
        16:58 [Advogada (Patrona)] Eh, nas vezes que ele trabalhava interno nas instalações da reclamada, em média, quantas vezes por semana ele e o reclamante trabalhavam...?
        17:07 [Interrogador] Quantas vezes por semana o senhor trabalhava internamente no hub da corretora?
        17:13 [Depoente] Dentro do hub, duas a três vezes na semana. O resto dos dias...
        17:17 [Interrogador] Que trabalhava dentro do hub da corretora umas duas ou três vezes na semana. O senhor sabe informar a frequência com que o reclamante fazia isso também?
        17:27 [Depoente] Não, mas a, a orientação é sempre tá disponível pra, pra outras cidades, né, para onde a gente tem cliente pra atender. Então, por exemplo, no meu caso eu tava em Piracicaba...
        17:37 [Interrogador] Que não sabe a frequência com que o reclamante comparecia em hubs da reclamada, mas a orientação que tinham era sempre estar à disposição para atender os clientes em outras cidades. É isso?
        17:54 [Depoente] Isso mesmo. Isso mesmo.
        17:56 [Interrogador] Então, os hubs eram em cidade diferente, que não era sempre na mesma cidade.
        18:00 [Depoente] É, a gente tem um hub principal, que é o hub ali, por exemplo, em Piracicaba ou em Sorocaba, e a gente tem a disponibilidade de trabalhar em qualquer outra, outra agência da, da Santander, qualquer outro espaço.
        18:11 [Interrogador] Que tanto o reclamante quanto o depoente tinham um hub principal que, no caso do depoente, era em Piracicaba e, no caso do reclamante, em Sorocaba, mas ambos poderiam atender clientes em agências de outras cidades. É isso?
        18:35 [Depoente] Isso mesmo.
        18:36 [Advogada (Patrona)] Mais alguma coisa, doutor?
        18:38 [Advogada (Patrona)] Não, excelência. Eh, eh, no mesmo, no mesmo, na mesma linha aí. Então ele não via, eh, eh, o reclamante em horário de...
        18:46 [Interrogador] O senhor não costumava, eh, estar presencialmente com o reclamante.
        18:51 [Depoente] Não.
        18:52 [Interrogador] Que não costumava estar presencialmente junto com o reclamante.
        18:57 [Advogada (Patrona)] Tá. Então ele sabe dizer, eh, eh, os horários que o reclamante fazia, isso aí o reclamante fazia, eh, ou era impressão?
        19:04 [Interrogador] Não, doutor, ele não, ele não viu o reclamante, ele não tinha, ele falou que eles não tinham controle de jornada, eh, eh, que ele, ele trabalhava em Piracicaba, o reclamante trabalhava em Sorocaba, que eles poderiam eventualmente atender algum cliente, eh, eh, fora da, da, da, dos, dos hubs de base deles, Piracicaba num, Sorocaba no outro, que eles não tinham, não, eles tinham hora de almoço, mas não controlavam isso. O, ele falou tudo isso.
        19:35 [Advogada (Patrona)] Tá. Ele se reportavam, tanto ele como o gerente, à mesma gerência, ao mesmo superior?
        19:38 [Interrogador] Que era a gerência que o senhor se reportava na época?
        19:41 [Depoente] Ao mesmo líder, ou, não, o nosso líder era o mesmo.
        19:45 [Interrogador] Que na época o reclamante e depoente tinham o mesmo líder na corretora. Quem era esse líder?
        19:52 [Depoente] Chama, é o nome dele, João Marcelo.
        19:55 [Interrogador] Que era o senhor João Marcelo.
        20:00 [Advogada (Patrona)] Mais alguma coisa?
        20:01 [Advogada (Patrona)] Sim, eh, eh, as variáveis que ele recebia, eh, a empresa pagava os reflexos também dessas variáveis? Mensais, semestrais?
        20:09 [Interrogador] O senhor recebia reflexo dessas variáveis em outras parcelas?
        20:14 [Depoente] Eh, desculpa, eu não entendi a...
        20:16 [Interrogador] Que não entendeu a pergunta do patrono da reclamada se recebia variáveis, reflexos de variáveis.
        20:28 [Interrogador] Doutor, as variáveis são lançadas no contracheque, doutor. Essas coisas, a prova documental. Tá tudo direitinho lá, segundo ele, né? Mais alguma coisa?
        20:38 [Advogada (Patrona)] Somente, excelência.
        20:39 [Interrogador] Obrigado, senhor. Doutora, quem é a senhora quer ouvir, eh, como segunda depoente?
        20:45 [Advogada (Patrona)] A Renata, que é do, do período do Santander, excelência.
        20:49 [Interrogador] Chamamos para a Renata.`,     
        link_audio: 'https://drive.google.com/drive/u/0/folders/1wnOlUpfyNW2uDgdpAOksE3uLJgCaWCmz',
        analise: `### BLOCO 1 — PREPOSTO
        O preposto demonstrou conhecer a função e a rotina do reclamante?
        Resposta: Não
        Explicação: Preposto não foi ouvido.

        O preposto respondeu às perguntas com segurança e objetividade?
        Resposta: Não
        Explicação: Preposto não foi ouvido.

        O preposto apresentou contradição relevante durante o depoimento?
        Resposta: Não
        Explicação: Preposto não foi ouvido.

        Avaliação geral do depoimento do preposto (foi favorável à empresa?):
        Resposta: Não
        Explicação: Preposto não foi ouvido.

        ### BLOCO 2 — TESTEMUNHA DA EMPRESA
        Existe testemunha da empresa?
        Resposta: Sim
        Explicação: A testemunha João Lucas, funcionário da empresa, foi ouvida.

        A testemunha respondeu com segurança e coerência?
        Resposta: Sim
        Explicação: O depoente respondeu de forma clara e consistente a todas as perguntas sobre suas funções, remuneração, jornada de trabalho e relação com o reclamante.

        ### BLOCO 3 — TESTEMUNHA DO RECLAMANTE
        Existe testemunha do reclamante?
        Resposta: Não
        Explicação: Não houve oitiva.

        O depoimento foi favorável à empresa?
        Resposta: Não
        Explicação: Não houve oitiva.

        ### BLOCO 4 — RESULTADO DA AUDIÊNCIA
        A prova oral favoreceu a empresa?
        Resposta: Sim
        Explicação: O depoimento da testemunha da empresa foi coerente e consistente, corroborando as práticas da reclamada e não apresentando fatos prejudiciais.

        O risco do processo aumentou?
        Resposta: Não
        Explicação: A prova oral produzida não trouxe elementos que agravassem a situação da empresa no processo.`
     
      },
      {
        processo: '2002345-22.2024.8.26.0200',
        state: 'open',
        resumo: `Participante 1: Eu tô liberado? Posso sair da sala?
        Participante 2: Não, não, só aguarde, por favor, tá? Espero terminar a sessão, tá bom? Só. Pode fechar o som do senhor, o senhor pode fechar, tá?
        Participante 1: Tá bom, acabou.

        [silêncio]

        Juiz: Senhora Renata, bom dia. A senhora nos ouve?
        Dona Renata: Bom dia, ouço sim.
        Juiz: Ah, Doutor Lucas, a câmera o senhor pode deixar aberta, tá? Só fechar o som, tá?
        Clerk: Tá OK.
        Juiz: Beleza.

        Juiz: Dona Renata, nome completo, por favor?
        [silêncio]
        Juiz: Senhora Renata, nome completo, por favor?
        Dona Renata: Renata de Almeida e Banés.

        [silêncio]

        Juiz: CPF da senhora, por favor?
        Dona Renata: 197 399 798 31.

        [silêncio]

        Juiz: Obrigado. RG da senhora, por favor?
        Dona Renata: 22 985 34444.
        Juiz: O RG é expedido para o Estado de São Paulo?
        Dona Renata: Sim.

        [silêncio]

        Juiz: Por gentileza, o endereço da senhora?
        Dona Renata: É Rua Vilma Tavares Simone, número 41. Sorocaba.
        Juiz: Tem complemento?
        Dona Renata: Não.
        Juiz: Bairro?
        Dona Renata: É Jardim Rosário Alcoleia.

        [silêncio]

        Juiz: Rosária?
        Dona Renata: Alcoleia.
        Participante 2: Alcoleia.
        Juiz: Alcoleia.
        Participante 2: Alcoleia.

        Juiz: Só um minuto, por favor.

        [silêncio]

        Juiz: Eh, a cidade então é Sorocaba, é isso?
        Dona Renata: Exato.

        [silêncio]

        Juiz: Tudo OK, Doutora.

        [silêncio]

        Juiz: Bom dia, Senhora Renata. Só um minutinho, por favor, Senhora.

        [silêncio]

        Juiz: Senhora Renata de Almeida e Banés.
        Dona Renata: Bom dia.

        Juiz: Eu queria esclarecer a senhora que o depoimento da senhora está sendo gravado, tá bom? E que será juntado aos autos ao final da sessão. Queria ainda esclarecer a senhora que a senhora está aqui na condição de testemunha e como tal tem obrigação de dizer a verdade sob pena de correr em crime de falso testemunho, que é punível com pena de prisão. Além disso, desde 11 de novembro de 2017, por força de alteração introduzida na CLT, a pessoa que depõe perante o juízo do trabalho na condição de testemunha que mente ou omite fato que tenha conhecimento e lhe foi perguntado, se sujeita a uma multa que varia de mais de 1 até 10% do valor da causa. O que significa, no caso deste processo, uma multa que pode chegar a 63.050 e 81 centavos. A senhora tem ciência disso e assume o compromisso de dizer a verdade?

        Dona Renata: Sim.

        Juiz: A senhora tem alguma relação de parentesco, amizade íntima ou inimizade com o reclamante, Senhor Rodolfo Fuentes Zacarias, ou com as reclamadas, Banco Santander Brasil SA ou Santander Corretora de Câmbio Valores Mobiliários SA?

        Dona Renata: Não.

        Juiz: Tem algum interesse que alguém ganhe ou perca essa ação? De alguma forma, a senhora se beneficia ou prejudica com o resultado do processo ou com o seu depoimento?

        Dona Renata: Também não.

        Juiz: A senhora trabalha ou trabalhou no Banco Santander ou na corretora?

        Dona Renata: Eu, na verdade, eu trabalho no Santander ainda, só que agora não mais como Santander, mas como Tuus, é uma coligada do Santander. Eu não me desliguei da empresa, eu continuo no Santander, mas nessa coligada.

        Juiz: Ela trabalha no Santander desde quando?

        Dona Renata: Desde 1993, há 32 anos.`,
        tipo_audiencia: 'Conciliação',
        link_audio: 'https://drive.google.com/drive/u/0/folders/1wnOlUpfyNW2uDgdpAOksE3uLJgCaWCmz',
        analise: `### BLOCO 1 — PREPOSTO
                  O preposto demonstrou conhecer a função e a rotina do reclamante?
                  Resposta: Não
                  Explicação: Preposto não foi ouvido.

                  O preposto respondeu às perguntas com segurança e objetividade?
                  Resposta: Não
                  Explicação: Preposto não foi ouvido.

                  O preposto apresentou contradição relevante durante o depoimento?
                  Resposta: Não
                  Explicação: Preposto não foi ouvido.

                  Avaliação geral do depoimento do preposto (foi favorável à empresa?):
                  Resposta: Não
                  Explicação: Preposto não foi ouvido.

                  ### BLOCO 2 — TESTEMUNHA DA EMPRESA
                  Existe testemunha da empresa?
                  Resposta: Sim
                  Explicação: Houve oitiva.

                  A testemunha respondeu com segurança e coerência?
                  Resposta: Sim
                  Explicação: A testemunha demonstrou conhecimento dos fatos e respondeu com clareza.

                  ### BLOCO 3 — TESTEMUNHA DO RECLAMANTE
                  Existe testemunha do reclamante?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  O depoimento foi favorável à empresa?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  ### BLOCO 4 — RESULTADO DA AUDIÊNCIA
                  A prova oral favoreceu a empresa?
                  Resposta: Não
                  Explicação: O depoimento da testemunha corroborou a alta hierarquia e responsabilidades do reclamante, o que não favorece a tese defensiva da empresa.

                  O risco do processo aumentou?
                  Resposta: Sim
                  Explicação: A confirmação de alta responsabilidade e autonomia do reclamante eleva o risco de condenação em eventuais pedidos ligados à jornada de trabalho ou equiparação salarial.`
                          
      },
      {
        processo: '2003456-33.2024.8.26.0200',
        state: 'open',
        resumo: `Aqui está a transcrição detalhada do áudio, com a identificação dos falantes:

                00:00 - Advogado: ...no banco.
                00:01 - Júlio César: Hoje eu sou especialista em antifraude.
                00:05 - Advogado: É, e desde quando você exerce essa função?
                00:11 - Júlio César: 2021.
                00:17 - Advogado: Me diga uma coisa. É comum os gerentes liberarem a compensação de cheques de clientes?
                00:27 - Júlio César: Não.
                00:30 - Advogado: É, o sistema autoriza a liberação de cheques mediante dupla assinatura?
                00:37 - Júlio César: Assinatura ou duplo controle? Dupla liberação?
                00:42 - Advogado: Para mim isso é uma assinatura, qualquer que seja o código que a pessoa coloca. Uma assinatura digital ou uma senha, dá, para mim dá no mesmo.
                00:50 - Júlio César: Tá, então sim, uma dupla assinatura sim.
                00:53 - Advogado: No caso desses cheques devolvidos da Márcia, houve a dupla assinatura?
                00:58 - Júlio César: Houve. Teve a solicitação, houve a solicitação e na sequência a liberação.
                01:04 - Advogado: E me diga uma coisa: esse é o protocolo para liberação de cheques?
                01:09 - Júlio César: Sim, sempre que você solicita um desbloqueio é necessário uma dupla liberação, né, pra fazer a confirmação daquele valor que foi solicitado ali o desbloqueio.

                01:21 - Advogado: Certo. Ela já tinha feito essas operações precedentemente, antes dessas operações da justa causa?
                01:32 - Júlio César: Quando nós atuamos, né, que nós fomos notificados, nós identificamos que para esses clientes aqui em questão, já tinham sido feito outras liberações.

                01:43 - Advogado: Certo. A pergunta que eu fiz não foi só essa. Se antes desse evento da justa causa, se para trás, na vida dela como gestora de agência, se ela já havia liberado outros cheques.
                01:55 - Júlio César: Não identificamos.

                01:59 - Advogado: Em outros clientes ela nunca tinha feito essa liberação?
                02:08 - Júlio César: O período que nós analisamos não identificamos.

                02:13 - Advogado: Não identificou nenhuma liberação? Foi a primeira da carreira dela?
                02:16 - Júlio César: A gente apurou um período. Não dá pra afirmar se foi o primeiro da carreira, porque não puxamos todo o histórico.

                02:26 - Advogado: Ela tem 20 anos de banco, é gerente há mais de 10. Nunca havia autorizado?
                02:39 - Júlio César: Não posso afirmar, analisamos apenas 2023.

                03:13 - Júlio César: A compensação...
                03:14 - Advogado: Desse período que o senhor avaliou, quantas operações?
                03:23 - Júlio César: Foram três clientes, totalizando 19 cheques.

                03:31 - Advogado: E quantos clientes ela atendia?
                03:37 - Júlio César: Não foi levantado.

                03:42 - Advogado: Então, erro na metodologia.

                04:30 - Júlio César: Primeiro ponto: identificar se o cheque tinha saldo pra compensar.
                04:55 - Advogado: O sistema não faz isso?
                04:57 - Júlio César: Não, porque a compensação é noturna.

                05:23 - Advogado: Entendi.
                05:36 - Júlio César: Ela libera o valor antes da compensação.

                06:19 - Júlio César: Sim.
                06:33 - Advogado: Como controlar outras operações do cliente?
                06:46 - Júlio César: Verificar saldo e possíveis débitos futuros.

                07:38 - Advogado: Entendi.

                07:41 - Advogada: Se a reclamante solicitava para outros liberarem?
                08:12 - Júlio César: Sim, ela solicitava e outro liberava.

                08:31 - Advogado: Ela também era segunda aprovadora?
                08:31 - Júlio César: Sim.

                08:48 - Advogado: O que os outros disseram?
                08:58 - Júlio César: Que liberaram porque ela pediu.

                09:31 - Advogado: Qual o procedimento correto?
                09:46 - Júlio César: Conferir e validar antes de liberar.

                10:31 - Advogado: Houve prejuízo?
                10:39 - Júlio César: Sim, cerca de 191 mil.

                11:11 - Advogado: Foi para cobrança?
                11:14 - Júlio César: Sim.

                11:46 - Advogado: Por que ela foi demitida e os outros não?
                11:46 - Júlio César: Porque ela foi a principal responsável.

                12:20 - Júlio César: O uso de cheques caiu drasticamente com o PIX.

                13:14 - Júlio César: O valor inclui juros.

                14:19 - Júlio César: Com duas assinaturas, o valor é liberado.

                15:05 - Advogado: Precisa justificar negativa?
                15:05 - Júlio César: Não.

                15:54 - Advogado: Outra funcionária foi punida?
                15:56 - Júlio César: Foi advertida.

                16:08 - Advogado: Obrigado.
                16:14 - Júlio César: Boa tarde.`,      
        link_audio: 'https://drive.google.com/drive/u/0/folders/1wnOlUpfyNW2uDgdpAOksE3uLJgCaWCmz',
        analise: `### BLOCO 1 — PREPOSTO
                  O preposto demonstrou conhecer a função e a rotina do reclamante?
                  Resposta: Sim
                  Explicação: Detalhou o processo de liberação de cheques, a necessidade de dupla assinatura e o papel da reclamante como solicitante principal das operações.

                  O preposto respondeu às perguntas com segurança e objetividade?
                  Resposta: Sim
                  Explicação: Apresentou respostas diretas e técnicas sobre os procedimentos do banco, o funcionamento do sistema e o escopo da auditoria interna.

                  O preposto apresentou contradição relevante durante o depoimento?
                  Resposta: Não
                  Explicação: As aparentes contradições foram esclarecimentos sobre o período e o foco da auditoria, não divergências sobre suas próprias afirmações.

                  Avaliação geral do depoimento do preposto (foi favorável à empresa?):
                  Resposta: Sim
                  Explicação: O depoimento confirmou a autoria das solicitações de liberação por parte da reclamante e o prejuízo financeiro causado à empresa.

                  ### BLOCO 2 — TESTEMUNHA DA EMPRESA
                  Existe testemunha da empresa?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  A testemunha respondeu com segurança e coerência?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  ### BLOCO 3 — TESTEMUNHA DO RECLAMANTE
                  Existe testemunha do reclamante?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  O depoimento foi favorável à empresa?
                  Resposta: Não
                  Explicação: Não houve oitiva.

                  ### BLOCO 4 — RESULTADO DA AUDIÊNCIA
                  A prova oral favoreceu a empresa?
                  Resposta: Sim
                  Explicação: O preposto confirmou a responsabilidade da reclamante na iniciativa das operações e o prejuízo financeiro para a empresa.

                  O risco do processo aumentou?
                  Resposta: Não
                  Explicação: A prova oral fortaleceu a tese da empresa.`
        
      },
    ],
  },
  {
    icone: '🔍',
    label: 'Análise do Agressor',
    nome_acao: 'Análise de agressor',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },
      ]},
      { grupo: 'ADVOGADO ADVERSO', itens: [
        { label: 'Nome do Advogado',   key: 'adv_nome' },
        { label: 'OAB',                key: 'adv_oab' },
        { label: 'Processos nos 24m',  key: 'adv_processos' },
      ]},      
      { grupo: 'ANÁLISE', itens: [
        { label: 'Resumo da Análise', key: 'resumo' },
        { label: 'Decisao', key: 'decisao'}
      ]},
    ],
    casos: [
      {
        processo: '5000859-84.2022.8.24.0043',
        state: 'open',
        adv_nome: 'Julio Manuel Urqueta Gomez Junior',
        adv_oab: '52867/SC',
        adv_processos: '40 processos',
        resumo: `Principais fundamentos da decisão:
                1. Altíssima padronização processual
                Dispensa de audiência: ≈ 96%
                Indica uso massivo de modelo pronto
                2. Dano moral “tabelado”
                Valores ≥ R$ 10.000 em ≈ 55% dos casos
                Forte indício de:
                automatização de petições
                ou estratégia repetitiva
                3. Fragilidade documental relevante
                Identidade sem data: ≈ 71%
                OCR inválido: ≈ 57%
                Isso é crítico do ponto de vista defensivo
                4. Narrativa genérica relevante
                Petições genéricas: ≈ 37,5%
                Indício de:
                baixa individualização
                possível produção em escala`,
        decisao : `O conjunto de processos não é aleatório — ele revela um padrão estruturado e repetitivo de atuação, com forte uso de modelos, valores padronizados e fragilidade documental relevante, o que justifica classificação como PADRÃO ESTRUTURAL RELEVANTE.`
      },
      
    ],
  },
  {
    icone: '📄',
    label: 'Verificação de Parecer',
    nome_acao: 'Verificar parecer',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },
        
      ]},
      { grupo: 'PARECER', itens: [
        { label: 'Documentos',   key: 'documentos' },        
      ]},
      
     
    ],
    casos: [
      {
        processo: '5064668-72.2024.8.13.0079',
        state: 'open',
        documentos: 'contrato,telas,extrato do serasa.',
        
      },
      {
        processo: '5311541-67.2024.8.21.0001',
        state: 'open',
        documentos: 'contrato, comprovante, telas, extrato bancario',
        
      },
      {
        processo: '5311571-05.2024.8.21.0001',
        state: 'open',
        documentos: 'contrato, comprovante ted,extrato bancario, parecer de fraude',
      },
    ],
  },
  {
    icone: '📄',
    label: 'Solicitar dispensa',
    nome_acao: 'Solicitar dispensa',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },
        
      ]},
      { grupo: 'Solicitar dispensa', itens: [
        { label: 'Dispensa',   key: 'dispensa' },        
      ]},
      
     
    ],
    casos: [
      {
        processo: '02.02.033.0003900649/24',
        state: 'open',
        dispensa: `
            AGENTE JURÍDICO
            DIAGNÓSTICO DA DECISÃO
            ────────────────────────────────

            ETAPA 1 — FUNDAMENTO DA SENTENÇA

            * O juiz condenou o réu devido à falha na prestação do serviço, evidenciada pela inexistência de comprovação da legitimidade da contratação dos empréstimos consignados.
            * O juiz afirmou que não havia comprovação da legitimidade da contratação dos empréstimos consignados.
            * Trecho da sentença: "No caso em concreto, evidenciou-se a falha na prestação do serviço, diante da inexistência de comprovação, pela parte ré, da legitimidade da contratação dos empréstimos consignados."

            ────────────────────────────────

            ETAPA 2 — CONFRONTO COM A CONTESTAÇÃO

            1. A prova mencionada pelo juiz realmente não foi apresentada.
            2. A contestação menciona a regularidade da contratação, mas não apresenta prova concreta da legitimidade do contrato.
            3. Não há indicação de que a prova foi juntada aos autos.

            ────────────────────────────────

            ETAPA 3 — DIAGNÓSTICO DO ERRO DECISÓRIO

            1️⃣ AUSÊNCIA REAL DE PROVA  
            A prova mencionada pelo juiz realmente não foi apresentada pela defesa. A contestação argumenta sobre a regularidade da contratação, mas não fornece documentação que comprove a legitimidade do contrato, conforme exigido pela sentença.

            ────────────────────────────────

            ETAPA 4 — VIABILIDADE JURÍDICA DO RECURSO

            * Não existe uma tese recursal sólida, pois a defesa não apresentou a prova necessária.
            * O recurso dependeria de revaloração probatória, mas a prova não foi apresentada.
            * Não há indício de erro de análise probatória do juízo, pois a decisão se baseou na ausência de prova.

            ────────────────────────────────
            AGENTE ECONÔMICO
            ANÁLISE DE VIABILIDADE DO RECURSO
            ────────────────────────────────

            MAJORAÇÃO

            majoracao_perc = 2%  
            majoracao_valor = 34535.1 × 0.02 = 690.702

            BASE TOTAL

            valor_base_total = 34535.1 + 1231.33 + 690.702 = 36457.132

            SELIC PROPORCIONAL

            fator_selic = 1 + (0.15 × (238 / 365)) = 1.09794520548

            VALOR FUTURO

            valor_futuro_projetado = 36457.132 × 1.09794520548 = 39997.646

            CUSTO ESPERADO DO RECURSO

            prob_reversao = 0.10  
            prob_manutencao = 0.90

            CER_final = (0.90 × 39997.646) + (0.10 × 1231.33) + 1231.33 = 37398.8474

            CUMPRIMENTO IMEDIATO

            cumprimento_imediato = 34535.1

            ECONOMIA

            economia_absoluta = 34535.1 - 37398.8474 = -2863.7474  
            economia_percentual = -2863.7474 / 34535.1 = -0.0829 (ou -8.29%)

            IMPACTO TEMPORAL

            economia_minima_exigida = 30%

            ────────────────────────────────
            DECISÃO FINAL
            ────────────────────────────────

            DECISAO_RECURSAL = {
            "recorrer": "NÃO",
            "CER_final": "R$ 37,398.85",
            "economia_percentual": "-8.29%",
            "economia_absoluta": "R$ -2,863.75"
            }

            CONCLUSÃO EXPLICADA (FUNDAMENTAÇÃO ESTRATÉGICA)

            A análise econômica do recurso indica que o valor da condenação é R$ 34,535.10, com uma probabilidade média de reversão de apenas 10%. O custo do preparo recursal é R$ 1,231.33, e o tempo médio de julgamento do recurso é de 238 dias. A projeção financeira da condenação com a SELIC resulta em um valor futuro de R$ 39,997.65. O custo esperado do recurso (CER) é R$ 37,398.85, que é superior ao cumprimento imediato da condenação.

            O custo esperado do recurso é calculado pela ponderação entre o cenário de manutenção da condenação (valor futuro projetado com SELIC), multiplicado pela probabilidade de manutenção, e o cenário de reversão da decisão, considerando apenas o custo do preparo recursal, multiplicado pela probabilidade de reversão.

            Assim, considerando o valor da condenação, a probabilidade média de reversão, o custo do preparo e o tempo médio do recurso, verifica-se que o valor esperado da estratégia recursal não gera economia relevante em comparação ao cumprimento imediato da condenação. Por essa razão, recomenda-se NÃO recorrer.`,
                    
            },
            {
              processo: '02.02.650.0003787511/24',
              state: 'open',
              dispensa: `### AGENTE JURÍDICO

                      #### ETAPA 1 — FUNDAMENTO DA SENTENÇA

                      - **Fato que levou o juiz a condenar o réu:** A condenação do réu foi baseada na constatação de fraude na assinatura do contrato, que divergia significativamente das assinaturas da autora em outros documentos.
                      - **Prova que o juiz afirmou não existir ou ser insuficiente:** O juiz afirmou que a requerida não apresentou provas robustas da contratação, como documentos complementares que comprovassem a transferência do valor contratado em favor da autora.
                      - **Trecho da sentença que demonstra isso:** "A requerida, por sua vez, não logrou êxito em comprovar a validade da contratação, pois sequer apresentou, por exemplo, documentos complementares aptos a comprovarem a transferência do valor contratado em favor da autora, limitando-se a requerida a juntar o suposto contrato, repise-se, com assinatura nitidamente divergente."

                      #### ETAPA 2 — CONFRONTO COM A CONTESTAÇÃO

                      1. **Prova inexistente na contestação:** A contestação não apresentou documentos complementares que comprovassem a transferência do valor contratado.
                      2. **Prova mencionada na contestação:** A contestação mencionou a existência do contrato, mas não apresentou provas adicionais.
                      3. **Prova juntada mas aparentemente ignorada pelo juízo:** Não há indicação de que provas relevantes tenham sido ignoradas pelo juízo.

                      #### ETAPA 3 — DIAGNÓSTICO DO ERRO DECISÓRIO

                      1️⃣ **AUSÊNCIA REAL DE PROVA**

                      A prova mencionada pelo juiz realmente não foi apresentada pela defesa. A contestação não trouxe documentos complementares que comprovassem a transferência do valor contratado, o que foi determinante para a decisão do juiz.

                      #### ETAPA 4 — VIABILIDADE JURÍDICA DO RECURSO

                      - **Existe tese recursal?** Sim, a defesa pode argumentar sobre a necessidade de perícia grafotécnica.
                      - **O recurso dependeria de revaloração probatória?** Sim, pois a questão central envolve a autenticidade da assinatura.
                      - **Existe indício de erro de análise probatória do juízo?** Não, o juiz baseou sua decisão na ausência de provas complementares e na divergência das assinaturas.

                      ### AGENTE ECONÔMICO

                      #### ANÁLISE DE VIABILIDADE DO RECURSO

                      **MAJORAÇÃO**

                      - majoracao_perc = 20%
                      - majoracao_valor = 12416.48 × 0.20 = 2483.296

                      **BASE TOTAL**

                      - valor_base_total = 12416.48 + 817.54 + 2483.296 = 15717.316

                      **SELIC PROPORCIONAL**

                      - fator_selic = 1 + (0.15 × (206 / 365)) = 1.084657534

                      **VALOR FUTURO**

                      - valor_futuro_projetado = 15717.316 × 1.084657534 = 17041.92

                      **CUSTO ESPERADO DO RECURSO**

                      - prob_reversao = 0.097
                      - prob_manutencao = 1 - 0.097 = 0.903
                      - CER_final = (0.903 × 17041.92) + (0.097 × 817.54) + 817.54 = 16112.92

                      **CUMPRIMENTO IMEDIATO**

                      - cumprimento_imediato = 12416.48

                      **ECONOMIA**

                      - economia_absoluta = 12416.48 - 16112.92 = -3696.44
                      - economia_percentual = -3696.44 / 12416.48 = -0.2977

                      **IMPACTO TEMPORAL**

                      - economia_minima_exigida = 30%

                      ### DECISÃO FINAL

                      - **DECISAO_RECURSAL = {**
                        - **"recorrer": "NÃO",**
                        - **"CER_final": "R$ 16,112.92",**
                        - **"economia_percentual": "-29.77%",**
                        - **"economia_absoluta": "R$ -3,696.44"**
                      - **}**

                      ### CONCLUSÃO EXPLICADA (FUNDAMENTAÇÃO ESTRATÉGICA)

                      A condenação no valor de R$ 12,416.48, com uma probabilidade média de reversão de apenas 9.7%, não justifica o custo do preparo recursal de R$ 817.54, especialmente considerando o tempo médio de julgamento do recurso de 206 dias. A projeção financeira da condenação com a SELIC resulta em um valor futuro de R$ 17,041.92, enquanto o custo esperado do recurso (CER) é de R$ 16,112.92. A economia percentual é negativa, indicando que o recurso não geraria economia relevante em comparação ao cumprimento imediato da condenação. Assim, considerando o valor da condenação, a probabilidade média de reversão, o custo do preparo e o tempo médio do recurso, verifica-se que o valor esperado da estratégia recursal não gera economia relevante em comparação ao cumprimento imediato da condenação. Por essa razão, recomenda-se NÃO recorrer.
                      `,
                        
      },
      {
        processo: '02.02.033.0004638209/25',
        state: 'open',
        dispensa: `                  
                  AGENTE JURÍDICO
                  DIAGNÓSTICO DA DECISÃO
                  ────────────────────────────────

                  ETAPA 1 — FUNDAMENTO DA SENTENÇA

                  * O fato que levou o juiz a condenar o réu foi a ausência de prova da existência do contrato de empréstimo consignado questionado pela autora.
                  * O juiz afirmou que não existia prova suficiente da contratação, pois o réu não apresentou o contrato assinado.
                  * Trecho da sentença: "No caso em exame, verifico que a parte requerida não se desincumbiu do ônus de provar a existência da contratação questionada pela parte requerente na presente demanda."

                  ────────────────────────────────

                  ETAPA 2 — CONFRONTO COM A CONTESTAÇÃO

                  1. A prova mencionada pelo juiz realmente não foi apresentada.
                  2. A prova foi mencionada na contestação, mas não foi juntada.
                  3. Não há indicação de que a prova tenha sido juntada aos autos.

                  ────────────────────────────────

                  ETAPA 3 — DIAGNÓSTICO DO ERRO DECISÓRIO

                  1️⃣ AUSÊNCIA REAL DE PROVA  
                  A prova mencionada pelo juiz realmente não foi apresentada pela defesa. O réu não conseguiu comprovar a existência do contrato de empréstimo consignado, o que levou à procedência parcial da ação.

                  ────────────────────────────────

                  ETAPA 4 — VIABILIDADE JURÍDICA DO RECURSO

                  * Não existe tese recursal sólida, pois a ausência de prova é um fato incontroverso.
                  * O recurso dependeria de revaloração probatória, mas não há indício de erro de análise probatória do juízo.
                  * Sem a apresentação de novas provas, a chance de sucesso recursal é baixa.

                  ────────────────────────────────
                  AGENTE ECONÔMICO
                  ANÁLISE DE VIABILIDADE DO RECURSO
                  ────────────────────────────────

                  MAJORAÇÃO

                  majoracao_perc = 2%  
                  majoracao_valor = 2620.13 × 0.02 = 52.4026

                  BASE TOTAL

                  valor_base_total = 2620.13 + 989.62 + 52.4026 = 3662.1526

                  SELIC PROPORCIONAL

                  fator_selic = 1 + (0.15 × (238 / 365)) = 1.0979452055

                  VALOR FUTURO

                  valor_futuro_projetado = 3662.1526 × 1.0979452055 = 4019.6467

                  CUSTO ESPERADO DO RECURSO

                  prob_reversao = 0.38  
                  prob_manutencao = 0.62

                  CER_final = (0.62 × 4019.6467) + (0.38 × 989.62) + 989.62 = 3481.8827

                  CUMPRIMENTO IMEDIATO

                  cumprimento_imediato = 2620.13

                  ECONOMIA

                  economia_absoluta = 2620.13 - 3481.8827 = -861.7527  
                  economia_percentual = -861.7527 / 2620.13 = -0.3288 (ou -32.88%)

                  IMPACTO TEMPORAL

                  economia_minima_exigida = 30%

                  ────────────────────────────────
                  DECISÃO FINAL
                  ────────────────────────────────

                  DECISAO_RECURSAL = {
                  "recorrer": "NÃO",
                  "CER_final": "R$ 3481.88",
                  "economia_percentual": "-32.88%",
                  "economia_absoluta": "R$ -861.75"
                  }

                  CONCLUSÃO EXPLICADA (FUNDAMENTAÇÃO ESTRATÉGICA)

                  A decisão de não recorrer é baseada na análise econômica e jurídica do caso. O valor da condenação é R$ 2620.13, e a probabilidade média de reversão do recurso é de 38%. O custo do preparo recursal é R$ 989.62, e o tempo médio de julgamento do recurso é de 238 dias. A projeção financeira da condenação com a SELIC resulta em um valor futuro de R$ 4019.65. O custo esperado do recurso (CER) é R$ 3481.88, que é superior ao cumprimento imediato da condenação.

                  O custo esperado do recurso é calculado pela ponderação entre o cenário de manutenção da condenação (valor futuro projetado com SELIC), multiplicado pela probabilidade de manutenção, e o cenário de reversão da decisão, considerando apenas o custo do preparo recursal, multiplicado pela probabilidade de reversão.

                  Assim, considerando o valor da condenação, a probabilidade média de reversão, o custo do preparo e o tempo médio do recurso, verifica-se que o valor esperado da estratégia recursal não gera economia relevante em comparação ao cumprimento imediato da condenação. Por essa razão, recomenda-se NÃO recorrer.`,
      },
    ],
  },
  {
    icone: '✍️',
    label: 'Elaboração de Peça',
    nome_acao: 'Validar contestação',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },
        { label: 'link', key: 'link' },
        { label: 'score', key: 'score' },
        { label: 'analise', key: 'analise'}
      ]},   
    ],
    casos: [
      {
        processo: '4001024-64.2026.8.26.0428',
        state: 'open',
        link:'https://docs.google.com/document/d/1ruTNV3fA4bTm40Yw9xDlYTIi9nI5x384XzUgaOe3Spw/edit?tab=t.0',
        score: '88',
        analise: `Qualidade dos insumos: alta
                  Pontos inconclusivos: Forma exata de assinatura/aceite do termo de adesão (física, eletrônica, voz).; Comprovação de que a autora recebeu pessoalmente o cartão (AR não exibido integralmente).; Extratos detalhados do benefício INSS com todos os descontos RMC.; Planilha de evolução da dívida (principal, juros, encargos, datas de desconto).; Registros completos de atendimento (SAC, Ouvidoria, Procon, etc.).; Conteúdo integral do regulamento do cartão e comprovação de ciência pela autora.

                  ────────────────────────────────────────────────────────────

                  ESTRATÉGIA DEFINIDA


                  Decisão operacional:
                    Parecer do cliente: defesa
                    Classificação: ratificar
                    Estratégia sugerida: defesa
                    Resumo: Ratifico a estratégia de defesa.`
        
      },
      {
        processo: '8001292-08.2026.8.05.0049',
        state: 'open',
        link:'https://docs.google.com/document/d/1q1zEcSTU7JPOwQj-5ZwJ0yhqZcSp-D8lnk0-rXAN0NY/edit?tab=t.0',
        score: '88',
        analise: `ANÁLISE DO CASO

                  Qualidade dos insumos: media
                  Pontos inconclusivos: divergência entre número de contrato citado na inicial (324745744-7) e número de contrato apresentado pelo banco (258025224); datas de prova de vida/biometria (05/07/2023) não coincidem com a data de contratação informada (30/01/2024); composição exata do valor contratado (R$ 2.457,04) versus valores destinados à quitação de dívida anterior (R$ 1.864,00) e crédito ao cliente (R$ 626,98); quantidade exata de parcelas efetivamente descontadas do benefício do autor antes do refinanciamento; eventual condição de analfabetismo do autor e se foi seguido o fluxo de assinatura a rogo previsto nos termos de uso; vinculação objetiva do dispositivo/telefone utilizado na biometria ao autor (titularidade da linha, etc.); existência ou não de descontos atuais em curso, considerando que o contrato consta como liquidado

                  ────────────────────────────────────────────────────────────

                  ESTRATÉGIA DEFINIDA


                  Decisão operacional:
                    Parecer do cliente: defesa
                    Classificação: ratificar
                    Estratégia sugerida: defesa
                    Resumo: Ratifico a estratégia de defesa.`
        
      },
      {
        processo: '4011460-02.2026.8.26.0002',
        state: 'open',
        link:'https://docs.google.com/document/d/1HlYNXrBfWj0SzgaBJatvhyp0-uZ8BKenygfnclzjjF0/edit?tab=t.0',
        score: '82',
        analise: `Pedidos principais: concessao de justica gratuita; tramite sem audiencia de conciliacao ou mediacao; revisao de clausulas contratuais do financiamento; declaracao de ilegalidade da cobranca de seguro prestamista; restituicao simples do valor pago a titulo de seguro prestamista; declaracao de ilegalidade da tarifa de registro de contrato; restituicao simples do valor pago a titulo de registro de contrato; declaracao de ilegalidade da tarifa de cadastro (com posterior desistencia parcial quanto a este ponto); restituicao simples do valor pago a titulo de tarifa de cadastro (com posterior desistencia parcial quanto a este ponto); declaracao de ilegalidade da tarifa de avaliacao do bem; restituicao simples do valor pago a titulo de avaliacao do bem; recalculo do IOF em caso de exclusao das tarifas tidas como ilegais; readequacao do valor financiado e do total a pagar com exclusao das tarifas impugnadas; autorizacao para deposito judicial mensal do valor incontroverso das parcelas; consignacao em pagamento dos valores incontroversos
                Qualidade dos insumos: media
                Pontos inconclusivos: valor da causa nao identificado na parte da inicial disponibilizada; inexistencia, nos autos acessiveis, do contrato de financiamento com todas as clausulas financeiras; ausencia de demonstrativos de cobranca (extratos, boletos, planilhas) para aferir a aplicacao pratica dos encargos

                ────────────────────────────────────────────────────────────

                ESTRATÉGIA DEFINIDA


                Decisão operacional:
                  Parecer do cliente: sem_parecer
                  Classificação: ratificar
                  Resumo: Ratifico a estratégia de defesa.`
       
      },
    ],
  },
  {
    icone: '⚖️',
    label: 'Cumprimento de Sentença',
    nome_acao: 'Analisar cumprimento de sentença',
    // ── Campos específicos desta etapa ──
    campos: [
      { 
        grupo: 'IDENTIFICAÇÃO', 
        itens: [
          { label: 'Nº do Processo', key: 'processo', destaque: true }
        ]
      },
      { 
        grupo: 'RESUMO', 
        itens: [
          { label: 'Detalhes', key: 'resumo' }
        ]
      }
    ],
    casos: [
      {
        processo: '1021930-75.2023.8.26.0576',
        resumo: `Consolidação jurídica do título concluída.

                Comparação da calculadora concluída com status=validado.

                Conclusão:
                A decisão consolidada foi baseada no acórdão, que prevaleceu sobre a sentença. O acórdão determinou a devolução da tarifa de registro de contrato de forma simples e em dobro para valores pagos após 30/03/2021, corrigidos a partir de cada desembolso e acrescidos de juros de mora. Não foram identificadas abusividades na cobrança da taxa de abertura de cadastro. A decisão não reconheceu valores para dano moral, custas ou honorários, conforme os campos ausentes identificados.

                Síntese do que foi julgado: O acórdão julgou procedente a devolução da tarifa de registro de contrato, com correção e juros, e improcedente a alegação de abusividade na taxa de abertura de cadastro. Não foram reconhecidos valores para dano moral, custas ou honorários.

                Fundamentos da decisão considerados: Sentença: não identificado | Acórdão: O valor cobrado a título de tarifa de registro (R$ 146,91) deve ser devolvido ao autor de forma simples, e de forma dobrada referente aos valores pagos após 30/03/2021. Quanto à taxa de abertura de cadastro, não se vislumbra abusividade visto que destinada ao custeio das despesas efetuadas com a análise que permite a concessão do crédito ao cliente.

                Resumo técnico-operacional:
                Status de validação: validado.
                Divergências identificadas: 0.
                Atualizações aplicadas: 2.`,
                        
      },
      {
        processo: '5013285-42.2025.8.09.0011',
        resumo: `Consolidação jurídica do título concluída.

                Comparação da calculadora concluída com status=nao_validado.

                Conclusão:
                A decisão consolidada foi baseada no acórdão, que prevalece sobre a sentença, conforme indicado na estrutura decisória. No entanto, foi identificada uma divergência no campo 'valor_base' do item 'dano_material', onde o valor encontrado foi 10625.44, mas não há um valor correto especificado. De acordo com as regras estabelecidas, o título consolidado é a fonte única e, portanto, o campo 'valor_base' para 'dano_material' foi removido devido à ausência de um valor correto. Além disso, foram feitas atualizações para garantir a aderência da calculadora ao título, como a atualização do 'valor_base' do 'dano_moral' para 10000.00.

                Síntese do que foi julgado: O acórdão determinou a procedência parcial das reivindicações, reconhecendo a necessidade de recalcular as parcelas contratuais com exclusão dos encargos abusivos e aplicação de uma tarifa de cadastro reduzida, mantendo a taxa de juros pactuada. Não foram identificados trechos literais relevantes para os itens de condenação, exceto pela orientação geral de liquidação pendente.

                Fundamentos da decisão considerados: Sentença: não identificado | Acórdão: não identificado

                Resumo técnico-operacional:
                Status de validação: nao_validado.
                Divergências identificadas: 1.
                Atualizações aplicadas: 2.
                Divergências principais: dano_material::valor_base (valor_divergente)`
       
      },
    ],
  
  },  
  {
    icone: '🔒',
    label: 'Encerramento',
    nome_acao: 'Encerramento',
    // ── Campos específicos desta etapa ──
    campos: [
      { grupo: 'IDENTIFICAÇÃO', itens: [
        { label: 'Nº do Processo', key: 'processo', destaque: true },        
      ]},      
      { grupo: 'RESUMO FINAL', itens: [
        { label: 'Observações de Encerramento', key: 'observacoes_encerramento' },
        { label: 'Encerramento Validado', key: 'encerramento_validado'}
      ]},
    ],
    casos: [
      {
        processo: '02.02.033.0004422176/25',
        state: 'done',
        observacoes_encerramento: `[VÁLIDA] CLASSIFICAÇÃO VALIDADA: SIM

                                  PERCENTUAL DE ASSERTIVIDADE: 100,00%

                                  AVALIAÇÃO DOS CRITÉRIOS:
                                    [INFO] FASE X MOTIVO: Sim
                                    [N/A] MOTIVO X DOSSIE: Não aplicável
                                    [INFO] DOCUMENTOS OBRIGATORIOS: Sim
                                    [INFO] COERENCIA DOCUMENTAL: Sim
                                    [N/A] COERENCIA FINANCEIRA: Não aplicável

                                  JUSTIFICATIVA RESUMIDA:
                                    A validação ocorreu por autorização formal do gestor.

                                  PONTOS DE ATENÇÃO:
                                    1. Classificação consistente conforme a matriz do escritório.`,
        encerramento_validado: `[VÁLIDO] STATUS DO ENCERRAMENTO: SIM

                              FASE FINAL RECOMENDADA: Condenação

                              DOCUMENTOS OBRIGATÓRIOS:
                                1. Sentença com julgamento de mérito

                              DOCUMENTOS RECEBIDOS:
                                1. Declaração de extinção em definitivo do litígio
                                2. Guia de depósito judicial
                                3. Projeto de sentença

                              ANÁLISE DOS DOCUMENTOS:
                                A sentença proferida julga parcialmente procedente o pedido, condenando o réu ao pagamento de indenização por danos morais no valor de R$ 5.000,00. Não há e-mail formal do banco autorizando encerramento por duplicidade.

                              ANÁLISE DOS VALORES:
                                O valor de R$ 5.000,00 foi determinado na sentença como indenização por danos morais.',      
                                    },
                                    {
                                      processo: '8001234-09.2024.8.26.0800',
                                      state: 'done',
                                      observacoes_encerramento: 'Revisão final antes do arquivamento: certidão de trânsito em julgado emitida, débitos quitados, sem recursos pendentes.',
                                      encerramento_validado: 'Sim — emitida em 10/03/2024',      
                                    },
                                    {
                                      processo: '8001234-09.2024.8.26.0800',
                                      state: 'done',
                                      observacoes_encerramento: 'Revisão final antes do arquivamento: certidão de trânsito em julgado emitida, débitos quitados, sem recursos pendentes.',
                                      encerramento_validado: 'Sim — emitida em 10/03/2024`,      
      },
      {
        processo: '02.02.033.0004422176/25',
        state: 'done',
        observacoes_encerramento: `[VÁLIDA] CLASSIFICAÇÃO VALIDADA: SIM

                                  PERCENTUAL DE ASSERTIVIDADE: 100,00%

                                  AVALIAÇÃO DOS CRITÉRIOS:
                                    [INFO] FASE X MOTIVO: Sim
                                    [N/A] MOTIVO X DOSSIE: Não aplicável
                                    [INFO] DOCUMENTOS OBRIGATORIOS: Sim
                                    [INFO] COERENCIA DOCUMENTAL: Sim
                                    [N/A] COERENCIA FINANCEIRA: Não aplicável

                                  JUSTIFICATIVA RESUMIDA:
                                    A validação ocorreu por autorização formal do gestor.

                                  PONTOS DE ATENÇÃO:
                                    1. Classificação consistente conforme a matriz do escritório.`,
        encerramento_validado: `[VÁLIDO] STATUS DO ENCERRAMENTO: SIM

                                FASE FINAL RECOMENDADA: Acordo

                                DOCUMENTOS OBRIGATÓRIOS:
                                  1. Termo de Acordo
                                  2. Comprovante de Pagamento
                                  3. Sentença Homologatória

                                DOCUMENTOS RECEBIDOS:
                                  1. Declaração de Extinção em Definitivo do Litígio
                                  2. Composição de Acordo
                                  3. Relatório de Assinaturas
                                  4. Sentença

                                ANÁLISE DOS DOCUMENTOS:
                                  Os documentos recebidos incluem a Declaração de Extinção, a Composição de Acordo assinada eletronicamente e a Sentença que confirma o acordo. Não há e-mail formal do banco para duplicidade.

                                ANÁLISE DOS VALORES:`,      
      },
      {
        processo: '02.02.650.0002732248/19',
        state: 'done',
        observacoes_encerramento: `[VÁLIDA] CLASSIFICAÇÃO VALIDADA: SIM

                                  PERCENTUAL DE ASSERTIVIDADE: 100,00%

                                  AVALIAÇÃO DOS CRITÉRIOS:
                                    [INFO] FASE X MOTIVO: Sim
                                    [N/A] MOTIVO X DOSSIE: Não aplicável
                                    [INFO] DOCUMENTOS OBRIGATORIOS: Sim
                                    [INFO] COERENCIA DOCUMENTAL: Sim
                                    [N/A] COERENCIA FINANCEIRA: Não aplicável

                                  JUSTIFICATIVA RESUMIDA:
                                    A validação ocorreu por autorização formal do gestor.

                                  PONTOS DE ATENÇÃO:
                                    1. Classificação consistente conforme a matriz do escritório.`,
        encerramento_validado: `[VÁLIDO] STATUS DO ENCERRAMENTO: SIM

                                FASE FINAL RECOMENDADA: Êxito

                                DOCUMENTOS OBRIGATÓRIOS:
                                  1. Sentença

                                DOCUMENTOS RECEBIDOS:
                                  1. Declaração de Extinção em Definitivo do Litígio
                                  2. Sentença

                                ANÁLISE DOS DOCUMENTOS:
                                  A sentença anexada ao processo declara a improcedência dos pedidos iniciais, extinguindo o processo com julgamento de mérito.

                                ANÁLISE DOS VALORES:
                                  Não se aplica, pois não há acordo envolvido.`,      
                                      },
      
    ],
  },
];

// ─── Passos do robô ────────────────────────────────────
const ROBO_STEPS = [
  '🤖 Iniciando robô...',
  '🔐 Autenticando no sistema...',
  '📂 Abrindo processo...',
  '🔍 Lendo dados do processo...',
  '📋 Verificando campos obrigatórios...',
  '✍️  Preenchendo informações...',
  '✅ Dados confirmados',
];

// ─── DOM ───────────────────────────────────────────────
const etapaList   = document.getElementById('etapa-list');
const casesGrid   = document.getElementById('cases-grid');
const stageTitle  = document.getElementById('stage-title');
const stageIcon   = document.getElementById('stage-icon');
const stageSub    = document.getElementById('stage-subtitle');
const detailPanel = document.getElementById('detail-panel');
const mainEl      = document.getElementById('main');
const statusDot   = document.getElementById('status-dot');
const statusText  = document.getElementById('status-text');
const panelProc   = document.getElementById('panel-processo');
const panelState  = document.getElementById('panel-state');
const panelFields = document.getElementById('panel-fields');

// ─── Estado ────────────────────────────────────────────
let etapaAtiva = null;

// ═══════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════
function init() {
  statusDot.className    = 'dot ok';
  statusText.textContent = 'modo demo — dados locais';

  renderSidebar();
  selecionarEtapa(0);
}

// ═══════════════════════════════════════════════════════
//  SIDEBAR
// ═══════════════════════════════════════════════════════
function renderSidebar() {
  etapaList.innerHTML = '';

  ETAPAS.forEach((etapa, idx) => {
    if (idx > 0) {
      const conn = document.createElement('div');
      conn.className = 'connector';
      etapaList.appendChild(conn);
    }

    const li = document.createElement('li');
    li.id = `etapa-li-${idx}`;
    li.innerHTML = `
      <span class="etapa-num mono">${String(idx + 1).padStart(2, '0')}</span>
      <span class="etapa-icon">${etapa.icone}</span>
      <span class="etapa-label">${etapa.label}</span>
      <span class="badge-count">${etapa.casos.length}</span>
    `;
    li.onclick = () => selecionarEtapa(idx);
    etapaList.appendChild(li);
  });
}

// ═══════════════════════════════════════════════════════
//  SELECIONAR ETAPA
// ═══════════════════════════════════════════════════════
function selecionarEtapa(idx) {
  fecharPainel();

  document.querySelectorAll('#etapa-list li').forEach(li => li.classList.remove('active'));
  const liEl = document.getElementById(`etapa-li-${idx}`);
  if (liEl) liEl.classList.add('active');

  etapaAtiva = idx;
  const etapa = ETAPAS[idx];

  stageIcon.textContent  = etapa.icone;
  stageTitle.textContent = etapa.label;
  stageSub.textContent   = `${etapa.nome_acao} · ${etapa.casos.length} caso(s)`;

  // ← passa o índice da etapa para renderCasos
  renderCasos(etapa.casos, idx);
}

// ═══════════════════════════════════════════════════════
//  RENDER CARDS
// ═══════════════════════════════════════════════════════
function renderCasos(casos, idxEtapa) {
  casesGrid.innerHTML = '';

  casos.forEach((caso, i) => {
    const card = document.createElement('div');
    card.className = 'case-card';
    card.id = `card-${i}`;

    const stateClass = mapStateClass(caso.state);
    const stateLabel = mapStateLabel(caso.state);

    const resumoBase = caso.resumo || caso.breve_relato || '';
    const resumo = resumoBase
      ? resumoBase.substring(0, 130) + '…'
      : 'Sem descrição';

    card.innerHTML = `
      <span class="card-num">CASO · ${String(i + 1).padStart(3, '0')}</span>
      <div class="card-processo">${caso.processo}</div>
      <div class="card-resumo">${resumo}</div>
      <div class="card-footer">
        <span class="card-state ${stateClass}">${stateLabel}</span>
        <span class="card-arrow">→</span>
      </div>
    `;

    // ← passa idxEtapa para abrirPainel
    card.onclick = () => abrirPainel(caso, i, idxEtapa);
    casesGrid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════════════
//  PAINEL — ABRIR COM SIMULAÇÃO DO ROBÔ
// ═══════════════════════════════════════════════════════
function abrirPainel(caso, cardIdx, idxEtapa) {
  document.querySelectorAll('.case-card').forEach(c => c.classList.remove('active-card'));
  document.getElementById(`card-${cardIdx}`)?.classList.add('active-card');

  panelProc.textContent = caso.processo;

  const stateClass = mapStateClass(caso.state);
  const stateLabel = mapStateLabel(caso.state);
  panelState.className   = `card-state ${stateClass}`;
  panelState.textContent = stateLabel;

  detailPanel.classList.add('open');
  mainEl.classList.add('panel-open');

  // ← passa idxEtapa para simularRobo
  simularRobo(caso, idxEtapa);
}

// ═══════════════════════════════════════════════════════
//  SIMULAÇÃO DO ROBÔ
// ═══════════════════════════════════════════════════════
function simularRobo(caso, idxEtapa) {
  panelFields.innerHTML = '';

  // --- LOG DO ROBÔ ---
  const logBox = document.createElement('div');
  logBox.className = 'robo-log';
  logBox.id = 'robo-log';
  panelFields.appendChild(logBox);

  const divider = document.createElement('div');
  divider.className = 'robo-divider';
  divider.id = 'robo-divider';
  divider.style.display = 'none';
  panelFields.appendChild(divider);

  const fieldsWrap = document.createElement('div');
  fieldsWrap.id = 'fields-wrap';
  panelFields.appendChild(fieldsWrap);

  let stepDelay = 0;
  ROBO_STEPS.forEach((step, i) => {
    stepDelay += i === 0 ? 0 : 500 + Math.random() * 300;

    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'robo-line';
      line.innerHTML = `<span class="robo-cursor">▶</span> ${step}`;
      logBox.appendChild(line);
      logBox.scrollTop = logBox.scrollHeight;

      if (i === ROBO_STEPS.length - 1) {
        // ← passa idxEtapa para mostrarCampos
        setTimeout(() => mostrarCampos(caso, fieldsWrap, divider, idxEtapa), 700);
      }
    }, stepDelay);
  });
}

// ═══════════════════════════════════════════════════════
//  MOSTRAR CAMPOS — usa o schema da etapa ativa
// ═══════════════════════════════════════════════════════
function mostrarCampos(caso, container, divider, idxEtapa) {
  divider.style.display = 'block';

  // ← lê os grupos definidos na etapa correspondente
  const grupos = ETAPAS[idxEtapa].campos;

  let delay = 0;

  grupos.forEach(grupo => {
    const sec = document.createElement('div');
    sec.className = 'panel-section-label';
    sec.style.opacity = '0';
    sec.style.animation = `field-in .3s ease forwards ${delay}ms`;
    sec.textContent = grupo.grupo;
    container.appendChild(sec);
    delay += 120;

    grupo.itens.forEach(item => {
      const row = document.createElement('div');
      row.className = 'field-row';
      row.style.animationDelay = `${delay}ms`;

      // ← busca o valor pelo key definido no schema
      const rawValue = caso[item.key];
      const isEmpty  = !rawValue || !String(rawValue).trim();

      row.innerHTML = `
        <div class="field-label">${item.label}</div>
        <div class="field-value ${item.destaque ? 'highlight' : ''} ${isEmpty ? 'empty' : 'typing'}">
          ${isEmpty ? 'não informado' : ''}
        </div>
      `;
      container.appendChild(row);

      if (!isEmpty) {
        const valueEl = row.querySelector('.field-value');
        const text    = String(rawValue).trim();
        const typeDelay = delay + 200;

        setTimeout(() => {
          let idx = 0;
          const speed = Math.max(10, Math.min(35, 1000 / text.length));
          const iv = setInterval(() => {
            valueEl.textContent = text.substring(0, idx + 1);
            valueEl.classList.add('typing');
            idx++;
            if (idx >= text.length) {
              clearInterval(iv);
              valueEl.classList.remove('typing');
            }
          }, speed);
        }, typeDelay);
      }

      delay += 200;
    });
  });
}

// ═══════════════════════════════════════════════════════
//  FECHAR PAINEL
// ═══════════════════════════════════════════════════════
function fecharPainel() {
  detailPanel.classList.remove('open');
  mainEl.classList.remove('panel-open');
  document.querySelectorAll('.case-card').forEach(c => c.classList.remove('active-card'));
}

// ═══════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════
function mapStateClass(state) {
  return { done: 'state-done', open: 'state-open', cancel: 'state-canceled', canceled: 'state-canceled' }[state] || 'state-default';
}
function mapStateLabel(state) {
  return { done: 'Concluído', open: 'Em andamento', cancel: 'Cancelado', canceled: 'Cancelado' }[state] || 'Pendente';
}

init();