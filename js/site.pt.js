/* ---------- textos: _(texto entre aspas) marca o que o installer/site-i18n.mjs traduz nas páginas en/ e es/ ---------- */
const _=s=>s,f=(s,n)=>s.replace("{n}",n),LANG=document.documentElement.lang.slice(0,2);
/* ---------- páginas: endereço de cada assunto (o gerador escreve) ---------- */
const URLS=/*URLS*/{"inicio":"./","overlays":"overlays/","virtual":"engenheiro-virtual/","equipe":"equipe/","estrategia":"estrategia/","analise":"analise/","celular":"celular/","como":"como-usar/","fov":"campo-de-visao/","baixar":"baixar/","versoes":"novidades/","privacidade":"privacidade/","termos":"termos/"}/*FIM*/,PART={real:"equipe",pitwall:"equipe",cards:"equipe",historico:"analise",voltas:"analise",faq:"baixar",testadores:"baixar",precos:"baixar",mais:"inicio",corrida:"inicio",experimente:"overlays"};
const at=(go,to)=>PART[go]?URLS[PART[go]]+"#"+go:URLS[go]+(to?"#"+to:"");
/* ---------- overlays (nomes e descrições do app) ---------- */
const OV_CATS=[["pos",_("Posições")],["tempo",_("Tempos")],["carro",_("Carro")],["trafego",_("Tráfego")],["pista",_("Pista")],["eng",_("Engenheiro e piloto")],["pc",_("Computador")]];
const OV=[
 ["relative","pos",_("Relativos"),_("Quem está perto de você na pista, à frente e atrás, independente da posição na corrida."),[_("Diferença em segundos para cada carro"),_("Cor da classe em corrida multiclasse"),_("Ideal para saber com quem você briga de verdade"),_("Marque pilotos como rival, amigo ou atenção e veja o símbolo ao lado do nome")]],
 ["relativesimple","pos",_("Relativos simples"),_("Só posição, nome e distância de quem está perto de você na pista, em letras grandes."),[_("Leitura rápida, sem tirar o olho da pista"),_("Bom para telas pequenas")],1],
 ["standings","pos",_("Classificação"),_("Posições da sessão com gaps, tempos e paradas, geral ou por classe."),[_("Gap para o líder e intervalo"),_("Última e melhor volta, número de paradas"),_("Geral ou só a sua classe"),_("Marque pilotos como rival, amigo ou atenção e veja o símbolo ao lado do nome")]],
 ["standingssimple","pos",_("Classificação simples"),_("Só posição, nome e distância: os primeiros e os carros em volta de você na corrida."),[_("Os primeiros e os seus vizinhos"),_("Letras grandes")],1],
 ["trackbar","pos",_("Faixa da pista"),_("Todos os carros numa faixa pela posição na volta, na cor da classe, com você e os rivais diretos marcados."),[_("Veja o grid inteiro de uma vez"),_("Rivais diretos destacados"),_("Carros no box marcados")]],
 ["delta","tempo",_("Delta"),_("Diferença para a sua melhor volta, com barra e tempos."),[_("Barra verde ou vermelha ao vivo"),_("Pode comparar com a melhor, a última, uma volta de referência ou de um amigo"),_("A cor pode mostrar se você está ganhando ou perdendo agora")]],
 ["sectors","tempo",_("Setores"),_("Seus setores contra o carro da frente, o de trás e o melhor da sessão: onde você ganha e perde tempo."),[_("Comparação com rivais diretos"),_("Melhor setor da sessão")]],
 ["minisectors","tempo",_("Mini-setores"),_("A volta em 24 pedaços coloridos (roxo, verde, amarelo) e quanto você ganhou ou perdeu na última curva contra a sua melhor volta."),[_("24 pedaços por volta"),_("Resultado da última curva na hora"),_("Também pintado no mapa da pista")]],
 ["laps","tempo",_("Voltas"),_("Suas últimas voltas com tempo, diferença para a melhor e combustível gasto."),[_("Constância volta a volta"),_("Consumo de cada volta")]],
 ["session","tempo",_("Sessão"),_("Tipo de sessão, tempo ou voltas restantes, volta, posição, hora do dia e stint."),[_("Tudo da sessão num bloco só"),_("Hora do dia na pista")]],
 ["simpledash","carro",_("Painel simplificado"),_("Marcha com anel de rotação, luzes de troca, velocidade, posição e três blocos de informação à sua escolha."),[_("Anel de RPM em volta da marcha"),_("Três blocos que você escolhe")],1],
 ["dashboard","carro",_("Painel avançado"),_("Luzes de troca, marcha, auxílios, combustível, tempos, avisos do carro e pneus num painel só."),[_("Painel completo de corrida"),_("Avisos do carro em destaque")]],
 ["inputs","carro",_("Inputs"),_("Pedais, gráfico dos últimos segundos, volante, marcha e rotação, em blocos que você organiza."),[_("Acelerador, freio e embreagem"),_("Gráfico dos últimos segundos"),_("Blocos que você reorganiza")]],
 ["gforce","carro",_("Círculo de G"),_("Força G na freada, na curva e na aceleração, com rastro, máximo e os pneus que escorregam."),[_("Rastro dos últimos segundos"),_("Máximo de cada direção")]],
 ["brakegrip","carro",_("Freio e tração"),_("As 4 rodas com a pressão de freio, vermelhas quando travam e amarelas quando patinam, com ABS, TC e a contagem da volta."),[_("Roda travando em vermelho"),_("Roda patinando em amarelo"),_("Quantas vezes na volta")]],
 ["balance","carro",_("Equilíbrio do carro"),_("Medidor de sub e sobre-esterço ao vivo, média da volta e equilíbrio em cada curva."),[_("Medidor ao vivo"),_("Tabela por curva para o acerto")]],
 ["tyres","carro",_("Pneus e freios"),_("O carrinho: pressão, temperatura dos pneus e dos freios e desgaste de pastilha e disco nas quatro rodas."),[_("Temperatura do pneu e do freio, com a faixa que você escolher"),_("Pressão atual e fria sugerida"),_("Desgaste em % e por hora")]],
 ["tyressimple","carro",_("Pneus e freios simples"),_("Quatro rodas com a temperatura do pneu e do freio: azul frio, verde no ponto, vermelho quente."),[_("Só cores: frio, no ponto, quente")],1],
 ["damage","carro",_("Danos"),_("O desenho do carro com as partes batidas em cor e quanto tempo leva o conserto na parada."),[_("Carroceria e suspensão, roda por roda"),_("Segundos de conserto")]],
 ["fuel","carro",_("Combustível"),_("Consumo médio, quanto falta e quanto abastecer."),[_("Voltas que ainda dá"),_("Quanto abastecer na próxima parada")]],
 ["fuelsimple","carro",_("Combustível simples"),_("Litros no tanque, voltas que ainda dá e quanto falta para terminar a corrida."),[_("Três números grandes")],1],
 ["pitassist","carro",_("Assistente de box"),_("No pit lane: limitador, velocidade, o que está no MFD, parada obrigatória, janela e onde você volta à pista."),[_("Aviso de limitador"),_("O que está marcado no MFD"),_("Onde você volta à pista")]],
 ["radar","trafego",_("Radar"),_("Carros em volta do seu, vistos de cima e na cor da classe, com o lado aceso quando alguém está ao lado e aviso de quem chega rápido por trás."),[_("Vista de cima, com número do carro"),_("Seta para quem chega rápido")]],
 ["blindspot","trafego",_("Ponto cego"),_("Duas barras nas laterais que acendem quando tem carro ao seu lado."),[_("Discreto, nas bordas da tela"),_("Afastado nas três telas")]],
 ["overtake","trafego",_("Ultrapassagem"),_("Avisa quando alguém chega rápido por trás, um carro de classe mais rápida se aproxima ou vão te dar uma volta."),[_("Aviso antes de ser surpreendido")]],
 ["traffic","trafego",_("Aviso de tráfego"),_("Avisa quem de outra classe chega por trás e quem de outra classe você vai alcançar, com o tempo até isso."),[_("Feito para corridas multiclasse"),_("Tempo até o encontro")]],
 ["rejoin","trafego",_("Pode voltar?"),_("Depois de rodar ou sair da pista: espera, quase ou livre, pelo tempo de quem vem chegando. Só aparece nessa hora."),[_("Quantos carros vêm e em quantos segundos"),_("O engenheiro fala junto"),_("A decisão é sua: ele não vê grama, brita nem muro")]],
 ["qualygap","trafego",_("Espaço na classificação"),_("Na volta de saída da classificação: segurar, deixar passar ou abrir a volta, com quem está perto e o tempo que resta."),[_("Você e os carros perto numa faixa"),_("Quantas voltas ainda dá para abrir"),_("Some quando a volta rápida começa")]],
 ["flags","pista",_("Bandeiras"),_("Bandeira atual em destaque, com o que ela pede, e os setores com amarela."),[_("O que a bandeira pede"),_("Setores com amarela")]],
 ["weather","pista",_("Clima"),_("Chuva agora e previsão para 10 e 30 minutos, temperaturas, aderência e vento."),[_("Previsão em 10 e 30 minutos"),_("Ar, pista e aderência")]],
 ["map","pista",_("Mapa da pista"),_("Traçado da pista com a posição de todos os carros. O desenho aparece depois da sua primeira volta."),[_("Pode seguir o seu carro com zoom"),_("Mini-setores pintados no traçado")]],
 ["events","pista",_("Feed de eventos"),_("Acidentes, penalidades e voltas mais rápidas da sessão, o mais novo em cima, com filtros por classe e por carros perto."),[_("Filtro por classe"),_("Só os carros perto de você")]],
 ["radio","eng",_("Rádio do engenheiro"),_("Mensagens que o engenheiro manda pelo pit wall, também faladas com voz de rádio."),[_("Texto do que o engenheiro falou"),_("Mensagens do engenheiro real")]],
 ["goals","eng",_("Objetivos"),_("As metas que você escolheu no treino e quanto falta em cada uma. Sem nenhuma escolhida, não aparece."),[_("Até três metas"),_("Barra de progresso em cada uma")]],
 ["connect","eng",_("Pedido de conexão"),_("Quem quer receber os seus dados agora, e como responder pelo volante ou por voz, sem sair do jogo. Só aparece quando alguém pede."),[_("O nome do PC de quem pede"),_("Sem resposta, ninguém entra")]],
 ["commands","eng",_("Comandos"),_("O que o PitSense está executando no jogo: o comando, quem pediu e se deu certo. Some sozinho depois do último comando."),[_("Feito, enviado ou falhou, com o motivo"),_("Tempo da gravação para achar o momento depois")]],
 ["heartrate","eng",_("Batimentos"),_("Seus batimentos vindos do relógio (PitSense Watch), com média, mínimo, máximo e gráfico dos últimos minutos."),[_("Gráfico dos últimos minutos"),_("Média, mínimo e máximo")]],
 ["pcsimple","pc",_("PC simples"),_("O básico do seu computador numa faixa pequena: FPS, placa de vídeo, processador e memória."),[_("Em linha ou em coluna"),_("Fica amarelo ou vermelho perto do limite")],1],
 ["pcfull","pc",_("PC completo"),_("Cada dado do seu computador com gráfico e os números atual, mínimo, médio e máximo. Você escolhe quais aparecem."),[_("Até 13 dados, cada um com o seu gráfico"),_("Temperatura, energia, uso e memória"),_("O FPS e a temperatura do processador usam um medidor opcional")]],
];

/* ---------- cards do pit wall ---------- */
const PW_CATS=[["corrida",_("Corrida")],["carro",_("Carro e pilotagem")],["estr",_("Estratégia")],["equipe",_("Equipe e histórico")]];
const PW=[
 ["standings","corrida",_("Classificação"),_("Posições com classe, carro, voltas, gap para o líder, intervalo, última e melhor volta, paradas e pneus.")],
 ["relative","corrida",_("Relativo"),_("Carros logo à frente e atrás na pista, com a diferença em segundos.")],
 ["timing","corrida",_("Volta atual"),_("Volta atual, prevista, última, melhor, setor, recorde do histórico, delta e melhores setores.")],
 ["sessionbox","corrida",_("Sessão"),_("Posição, volta, tempo restante, gaps, penalidade, parada obrigatória, stint e janela de pit.")],
 ["clockbig","corrida",_("Relógio"),_("Tempo que resta, hora na pista e volta, em números grandes.")],
 ["lane","corrida",_("Faixa da pista"),_("Todos os carros numa faixa pela posição na volta, com os carros no box.")],
 ["map","corrida",_("Mapa ao vivo"),_("Mapa da pista com a posição dos carros.")],
 ["battle","corrida",_("Batalha"),_("Carro à frente e atrás: diferença, quanto muda por volta e em quantas voltas alcança.")],
 ["compare","corrida",_("Comparar pilotos"),_("Escolha carros e compare última volta, melhor volta, setores, diferença na pista e tendência.")],
 ["pace","corrida",_("Ritmo dos rivais"),_("Média das últimas voltas dos rivais perto de você.")],
 ["gaps","corrida",_("Diferenças volta a volta"),_("Gráfico da diferença para o carro da frente e o de trás.")],
 ["traffic","corrida",_("Tráfego multiclasse"),_("Quem chega por trás, quem você vai alcançar, carros a ±5 s e carros no box.")],
 ["feed","corrida",_("Feed de eventos"),_("Acidentes, penalidades, voltas mais rápidas, bandeira verde e fim da sessão.")],
 ["records","corrida",_("Recordes"),_("Melhor volta, volta ideal, média das 5 melhores, melhores setores e voltas gravadas.")],
 ["tyres","carro",_("Pneus e freios"),_("Temperatura, pressão e desgaste dos 4 pneus e freios.")],
 ["brakes","carro",_("Freio e tração"),_("Pressão por roda, travadas, patinadas, pico e duração da frenagem, ABS e TC.")],
 ["balance","carro",_("Equilíbrio por curva"),_("Medidor ao vivo, média da volta, volta anterior e tabela por curva.")],
 ["drive","carro",_("Pilotagem"),_("Pedais, volante e velocidade da volta em gráfico.")],
 ["systems","carro",_("Eletrônica"),_("TC, ABS, mapa do motor e eletrônica.")],
 ["damage","carro",_("Danos"),_("Danos na carroceria e na suspensão.")],
 ["delta","carro",_("Delta ao vivo"),_("Diferença para a melhor volta ao vivo e os 3 setores coloridos.")],
 ["laps","carro",_("Voltas da sessão"),_("Tempos das voltas da sessão.")],
 ["consist","carro",_("Consistência"),_("Desvio, diferença entre melhor e pior, melhor sequência de 5 e gráfico das voltas.")],
 ["heart","carro",_("Batimentos"),_("Batimentos do piloto vindos do relógio, com média, mínimo, máximo e gráfico de 15 minutos.")],
 ["pc","carro",_("PC do piloto"),_("FPS, placa de vídeo, processador e memória do computador do piloto, com gráficos de FPS e de temperatura.")],
 ["pcalert","carro",_("Alerta do PC"),_("Verde com o computador do piloto bem. Vermelho, com o valor, quando ele passa do limite.")],
 ["pcwatch","carro",_("Avisos do PC"),_("Quanto falta para o limite em cada item do computador do piloto, e o que já passou nesta sessão.")],
 ["fuel","estr",_("Combustível"),_("Média, voltas restantes, autonomia, necessário até o fim, quanto abastecer e economia para não parar.")],
 ["plan","estr",_("Plano de parada"),_("Combustível, pneus e pressões da próxima parada.")],
 ["timeline","estr",_("Linha do tempo até o fim"),_("Janela de parada, combustível e fim do stint até o fim da prova.")],
 ["tyreplan","estr",_("Estimativa de desgaste"),_("Estimativa de desgaste dos pneus até o fim.")],
 ["rejoin","estr",_("Se parar agora"),_("Posição em que você volta se parar agora.")],
 ["pits","estr",_("Movimento de pit"),_("Quem está no box agora, onde você volta e o histórico de paradas.")],
 ["stint","estr",_("Stint e piloto"),_("Voltas no stint, ritmo médio, melhor do stint, consistência, tempo de piloto e paradas.")],
 ["swap","estr",_("Troca de piloto"),_("Quando trocar, combustível, pneus, reparo, pista, rivais e a lista do que fazer na parada.")],
 ["stints","estr",_("Plano e pilotos"),_("Próxima parada, pedidos e a tabela do plano por stint.")],
 ["stops","estr",_("Comparar paradas"),_("Para cada volta possível: onde você volta, carro à frente e atrás, tráfego e quanto abastecer.")],
 ["radio","equipe",_("Rádio"),_("Botões e mensagem livre para falar com o piloto, e as respostas dele na mesma lista.")],
 ["pitplan","equipe",_("Plano de box"),_("Manda combustível e pneus da próxima parada. O piloto aceita ou recusa no botão.")],
 ["englog","equipe",_("Log do engenheiro"),_("Tudo o que o engenheiro falou no rádio, com a hora.")],
 ["racelog","equipe",_("Histórico da corrida"),_("Paradas, toques, punições, posições e bandeiras da sua corrida, volta a volta.")],
 ["flags","equipe",_("Bandeiras e incidentes"),_("Bandeira agora, penalidade, volta válida, voltas inválidas e histórico.")],
 ["weather","equipe",_("Clima"),_("Ar, pista, aderência, chuva agora, em 10 e 30 minutos, vento e condição.")],
];

/* ---------- o que o engenheiro virtual fala: [ícone, assunto, explicação, áudio, fala] ---------- */
const SAYS=[
 ["⛽",_("Combustível e paradas"),_("Consumo, voltas que dá, quanto abastecer e o que fazer em cada parada."),"combustivel",_("Combustível só para mais 2 voltas. Para antes disso.")],
 ["🛞",_("Pneus e freios"),_("Desgaste, temperatura, pneus frios, pressões fora do ponto e freio quente ou frio demais."),"pneus",_("Sobra 0,6 psi com o pneu quente. Na parada, baixa a pressão fria isso.")],
 ["🏁",_("Rivais e gaps"),_("Quem você alcança, quem chega em você, ritmo e rival entrando no box."),"rivais",_("Você chega no 44 em 5 voltas. Tira 3 décimos por volta.")],
 ["🚩",_("Bandeiras, punições e dano"),_("Punição com o motivo, limitador esquecido, carro parado à frente e o custo do dano."),"bandeiras",_("Carro parado à frente, uns 300 metros. Cuidado.")],
 ["🌧️",_("Clima"),_("Chuva chegando, pista secando e a hora de trocar para chuva ou seco."),"clima",_("Tem chuva chegando em 10 minutos, confira o composto.")],
 ["🏆",_("Fim e endurance"),_("Aviso antes do fim do stint e um resumo falado no fim da corrida."),"fim",_("Fim de corrida: P3. Largou em P8, ganhou 5 posições. Corrida limpa, sem toques. Melhor volta 1 minuto e 48,4. Grande corrida, parabéns.")],
];
const FALA={spotter:_("Esquerda! Esquerda liberada."),dica:_("Dica: em Lesmo 1 você perde 0,24 em média para o seu melhor ali. Você freia 12 metros antes da sua referência. Pode ser a causa.")};

/* ---------- exemplo: uma corrida com o PitSense. As falas (aqui e no resto do site) são as frases do app, com números de exemplo;
   os áudios em audio/ foram feitos com as mesmas vozes e o mesmo efeito de rádio ---------- */
const STORY=[
 [_("Antes da corrida"),_("Tudo pronto em uma tela"),_("Em PREPARAR › ESTRATÉGIA, escolha o tipo de corrida. O PitSense confere o jogo, os overlays, o engenheiro e o plano, e mostra só o que falta."),"passo-preparar"],
 [_("No grid"),_("O briefing"),_("Duração, paradas, litros e quem vigiar: na tela, no celular ou falado sozinho antes da largada."),"virtual-briefing",["briefing",_("Corrida de 60 minutos, cerca de 33 voltas. 1 parada. Largue com 63 litros. Vigie o 44: larga atrás e foi 2 décimos mais rápido.")],"virtual"],
 [_("Volta 1"),_("Alguém ao seu lado"),_("Na largada não dá tempo de olhar o espelho. O spotter fala na hora, e o Radar e o Ponto cego mostram o mesmo carro."),"virtual-spotter",["spotter",_("Esquerda! Esquerda liberada.")],"virtual"],
 [_("Volta 13"),_("A caça ao carro da frente"),_("Os overlays mostram a diferença. O engenheiro faz a conta: quanto você tira por volta e quando alcança."),"inicio-abertura",["rivais",_("Você chega no 44 em 5 voltas. Tira 3 décimos por volta.")],"overlays"],
 [_("Volta 17"),_("A parada no box"),_("O engenheiro da equipe manda o plano, você aceita num botão do volante e o PitSense acerta o MFD, a tela de box do ACC."),"real-plano",["boxpronto",_("Box pronto: 48 litros.")],"real"],
 [_("Bandeirada"),_("O resultado"),_("O resumo sai falado no rádio, e o cartão da corrida fica pronto para salvar, copiar ou mandar ao Discord."),"mais-cartao",["fim",_("Fim de corrida: P3. Largou em P8, ganhou 5 posições. Corrida limpa, sem toques. Melhor volta 1 minuto e 48,4. Grande corrida, parabéns.")]],
 [_("Depois"),_("Onde ficou o tempo"),_("O relatório aponta a curva, quanto ela custa por volta e o que treinar, com uma meta em número."),"analise-relatorio",null,"analise"],
];

/* ---------- monte a sua tela: [overlay, x, y, largura (em % da tela), ligado, e o mesmo no celular] ---------- */
const LAB=[
 ["relative",2,3.5,25,1,[2,3,46,1]],["delta",41.5,3.5,17,1,[60,3,38,1]],["map",84.5,3.5,13,1,[70,30,27,0]],["radar",43,36,14,1,[38,34,24,0]],
 ["dashboard",35.5,64,29,1,[2,52,56,1]],["tyressimple",2.5,76,19,1,[2,70,40,0]],["fuelsimple",81,73,16.5,1,[64,66,33,1]],
 ["standings",2,30,27,0,[2,3,44,0]],["flags",40.5,20.5,19,0,[34,4,32,0]],["radio",72.5,33,25,0,[48,34,50,0]],["weather",70,54,27.5,0,[40,40,58,0]]];

/* ---------- imagens: largura e altura de cada uma (installer/site-imagens.mjs); w/NOME.webp inteira, w/NOME-m.webp com 800 px ---------- */
const IMG=/*IMG*/{"analise-curvas":[1720,690],"analise-diagnostico":[2160,1350],"analise-minisetores":[1730,950],"analise-pc":[2160,1350],"analise-player":[2160,1350],"analise-relatorio":[2160,1350],"analise-tela":[2160,1350],"baixar-licenca":[1120,1227],"card-balance":[1598,894],"card-battle":[1176,576],"card-brakes":[1598,894],"card-clockbig":[1176,576],"card-compare":[3184,894],"card-consist":[1598,894],"card-damage":[1176,680],"card-delta":[1176,576],"card-drive":[3184,894],"card-englog":[1598,1168],"card-feed":[1598,1776],"card-flags":[1176,840],"card-fuel":[1176,757],"card-gaps":[1862,894],"card-heart":[1176,656],"card-lane":[3184,894],"card-laps":[1598,600],"card-map":[1334,1776],"card-pace":[1862,894],"card-pc":[1246,926],"card-pcalert":[970,462],"card-pcwatch":[1302,944],"card-pitplan":[1176,584],"card-pits":[1176,772],"card-plan":[1176,576],"card-racelog":[1598,1188],"card-radio":[1598,1776],"card-records":[1598,894],"card-rejoin":[1176,576],"card-relative":[1176,689],"card-sessionbox":[1176,606],"card-standings":[2256,1461],"card-stint":[1176,576],"card-stints":[3184,935],"card-stops":[3184,894],"card-swap":[1176,576],"card-systems":[1176,586],"card-timeline":[3184,600],"card-timing":[1176,749],"card-traffic":[3184,894],"card-tyreplan":[1598,600],"card-tyres":[1598,1776],"card-weather":[1176,582],"celular-botoes":[1629,735],"celular-corridas":[780,1688],"celular-dash":[1629,735],"celular-mfd":[768,1698],"celular-painel":[768,1698],"celular-parada":[780,1688],"celular-pc":[1629,735],"celular-pitwall":[1600,720],"celular-recados":[780,1688],"celular-streamer":[2560,1600],"celular-tela":[2160,1350],"como-botoes":[2160,1350],"como-dashboard":[2160,1350],"como-exemplos":[2160,1350],"como-guia":[2160,1350],"como-licenca":[2160,1350],"como-pedais":[2160,1350],"como-streamer":[2160,1350],"estrategia-config":[853,1053],"estrategia-plano":[2160,1350],"estrategia-vivo":[2400,1350],"historico-corrida":[1538,538],"historico-gravacoes":[2160,1350],"historico-retomar":[1400,700],"historico-tela":[2160,1350],"historico-voltas":[1430,960],"inicio-abertura":[1600,1000],"inicio-celular":[1600,1000],"inicio-engenheiros":[1600,1000],"inicio-pista":[1920,1080],"mais-anotacoes":[1240,640],"mais-aovivo-pc":[1365,853],"mais-captura":[1200,1030],"mais-cartao":[1600,900],"mais-demo":[960,228],"mais-desempenho":[1340,745],"mais-discord":[870,340],"mais-feedback":[920,590],"mais-ficha":[1240,730],"mais-guia":[1280,800],"mais-historico-pc":[1352,845],"mais-levar":[1000,206],"mais-metas":[1240,735],"mais-perfil":[1412,902],"mais-pressao":[1296,623],"mais-setups":[990,619],"mais-simples":[1000,296],"mais-streamdeck":[1090,201],"mais-tracado":[1240,677],"overlay-balance":[524,440],"overlay-blindspot":[1256,440],"overlay-brakegrip":[425,439],"overlay-commands":[680,291],"overlay-connect":[1000,203],"overlay-damage":[280,410],"overlay-dashboard":[864,424],"overlay-delta":[600,282],"overlay-events":[716,121],"overlay-flags":[559,224],"overlay-fuel":[500,405],"overlay-fuelsimple":[380,220],"overlay-gforce":[384,467],"overlay-goals":[600,181],"overlay-heartrate":[729,245],"overlay-inputs":[720,539],"overlay-laps":[491,359],"overlay-map":[524,575],"overlay-minisectors":[560,177],"overlay-overtake":[619,139],"overlay-pcfull":[1133,670],"overlay-pcsimple":[1168,92],"overlay-pitassist":[885,494],"overlay-qualygap":[630,324],"overlay-radar":[368,368],"overlay-radio":[720,298],"overlay-rejoin":[510,192],"overlay-relative":[868,435],"overlay-relativesimple":[472,318],"overlay-sectors":[691,269],"overlay-session":[596,168],"overlay-simpledash":[1001,243],"overlay-standings":[1268,1099],"overlay-standingssimple":[472,507],"overlay-trackbar":[956,136],"overlay-traffic":[668,109],"overlay-tyres":[828,564],"overlay-tyressimple":[608,290],"overlay-weather":[1429,442],"overlays-borda":[2160,1350],"overlays-layouts":[2160,1350],"overlays-opcoes":[1600,1000],"overlays-tela":[2160,1350],"passo-instalar":[2160,1350],"passo-pista":[1600,1000],"passo-preparar":[2160,1350],"pista-engenheiro":[1920,1080],"pista-mapa":[1920,1080],"pista-meio":[1920,1080],"pista-tres-telas":[3840,720],"pitwall-editor":[2160,1350],"pitwall-tela":[2400,1350],"pitwall-tv":[2400,1350],"pitwall-unidades":[1370,800],"real-comandos":[1600,1000],"real-compartilhar":[2160,1350],"real-plano":[1040,1048],"real-radio":[2160,1350],"real-tela":[2160,1350],"relogio":[780,900],"streamer-tela":[1920,1080],"virtual-avisos-pc":[1104,900],"virtual-briefing":[853,475],"virtual-perguntar":[1104,626],"virtual-spotter":[1600,1000],"virtual-tela":[2160,1350],"virtual-treino":[980,500],"virtual-vozes":[2160,1350]}/*FIM*/;
// A mesma foto usada com dois nomes: um arquivo só.
const ALIAS={"inicio-pitwall":"pitwall-tela","inicio-estrategia":"estrategia-vivo","inicio-analise":"card-drive","inicio-historico":"card-racelog","inicio-real":"card-pitplan","inicio-virtual":"overlay-radio","inicio-overlays":"overlay-dashboard","estrategia-paradas":"card-stops","estrategia-stints":"card-stints","analise-equilibrio":"card-balance"};
const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),src=n=>IMG[n]?`img/w/${n}.webp`:`img/${n}.png`;
// O navegador baixa a menor que ainda fica nítida. "auto": o tamanho real na página; quem não conhece usa o resto da conta.
const SZ={big:"auto, (max-width:980px) 92vw, 620px",card:"auto, (max-width:980px) 92vw, 380px",thumb:"auto, (max-width:560px) 46vw, 300px"};
const setOf=n=>{const s=IMG[n];return s&&s[0]>1000?[`img/w/${n}-m.webp 800w`,...(s[0]>1600?[`img/w/${n}-g.webp 1280w`]:[]),`${src(n)} ${s[0]}w`].join(", "):""};
const attrs=(n,sizes)=>(IMG[n]?`width="${IMG[n][0]}" height="${IMG[n][1]}" `:"")+(setOf(n)?`sizes="${sizes}" srcset="${setOf(n)}" `:"")+`src="${src(n)}"`;
// Uma captura do app: "first" é a da abertura da página, que o navegador baixa antes de todas.
function shotHtml(file,label,mode,sizes=SZ.big,first){
  const n=ALIAS[file]||file,s=IMG[n];
  return `<div class="shot${mode?" "+mode:""}"${mode==="fit"?" data-fit":""}${s?` data-r="${(s[0]/s[1]).toFixed(3)}"`:""}><div class="bar"><i></i><i></i><i></i></div><img alt="${esc(label)}" data-img="${n}" decoding="async" ${first?'fetchpriority="high"':'loading="lazy"'} ${attrs(n,first?sizes.replace("auto, ",""):sizes)}></div>`;
}

/* ---------- pedaços prontos da página: o gerador põe cada um no elemento com o mesmo id ---------- */
const sayHtml=(id,text)=>`<div class="quote"><button class="play" type="button" data-voz="${LANG}-${id}" aria-label="${_("Ouvir")}">▶</button><span>“${text}”</span></div>`;
const NAMES={overlays:_("Overlays"),virtual:_("Engenheiro virtual"),real:_("Engenheiro real"),analise:_("Análise")};
const PIL=[["overlays",_("Overlays"),f(_("{n} janelas por cima do jogo, cada uma explicada."),OV.length)],["virtual",_("Engenheiro virtual"),_("Rádio com voz, spotter e treino.")],["real",_("Engenheiro real"),_("Voz, mensagens e plano de box, mesmo de longe.")],["pitwall",_("Pit wall"),f(_("{n} cards para a equipe, até na TV."),PW.length)],["estrategia",_("Estratégia"),_("Combustível, pneus e endurance ao vivo.")],["historico",_("Histórico"),_("Cada corrida gravada, volta a volta.")],["analise",_("Análise"),_("Curva por curva, com relatório.")],["celular",_("Celular e relógio"),_("Box pelo celular e batimentos.")]];
const VOICES=[["cadu",_("Português")],["alex",_("Português")],["dora",_("Português")],["dave",_("Espanhol")],["lucas",_("Inglês e espanhol")],["sofia",_("Inglês e espanhol")],["claude",_("Espanhol")],["emma",_("Inglês")],["marco",_("Inglês")],["john",_("Inglês")],["norman",_("Inglês")],["bryce",_("Inglês")]];
const listHtml=(list,prefix)=>list.map(o=>`<div class="item" id="${prefix==="card-"?"card":"ov"}-${o[0]}" tabindex="0" role="button" data-id="${o[0]}" data-c="${o[1]}">${shotHtml(prefix+o[0],o[2],"fit",SZ.thumb)}<div class="tx"><h4>${o[2]}${o[5]?' <span class="badge o">'+_("simples")+'</span>':""}</h4><p>${o[3]}</p></div></div>`).join("")+`<div class="idea" hidden><b>${_("Faltou algum?")}</b><span>${_("Mande a sua ideia pelo app, em Feedback. A resposta chega por lá.")}</span></div>`;
const filHtml=(list,cats,all)=>[["all",all],...cats].map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${c[0]==="all"}"${c[0]==="all"?' class="on"':""}>${c[1]}<span>${c[0]==="all"?list.length:list.filter(o=>o[1]===c[0]).length}</span></button>`).join("");
const ovName=id=>OV.find(o=>o[0]===id)[2];
/* novidades: usado também na página aberta, para mostrar todas */
const verDate=s=>{if(!s)return"";const [y,m,d]=s.split("-").map(Number);return new Intl.DateTimeFormat(document.documentElement.lang,{day:"numeric",month:"short",year:"numeric"}).format(new Date(y,m-1,d))};
// kind: "pc" ou "cel". Cada versão tem o próprio endereço: novidades/#v0.29.0 no PC e novidades/#cel-v0.8.9 no celular.
const verId=(v,kind)=>(kind==="cel"?"cel-v":"v")+v;
const verHtml=(list,kind)=>list.map((x,i)=>`<div class="ver" id="${verId(x.v,kind)}"><div class="vh"><b>${esc(x.v)}</b><span class="d">${verDate(x.d)}</span>${i?"":`<span class="badge o">${_("mais nova")}</span>`}<a class="vlink" href="${at("versoes")}#${verId(x.v,kind)}" aria-live="polite">${_("Copiar link")}</a></div><ul class="pts">${x.n.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`).join("");
const verMore=n=>f(_("Mostrar todas as {n} versões"),n);
const KINDS={ov:_("Overlay"),pw:_("Card do pit wall"),say:_("Fala do engenheiro"),story:_("Exemplo de corrida"),voice:_("Voz do engenheiro"),faq:_("Dúvida")};
/* busca: procura no índice que o installer/site-busca.mjs monta ({s: sinônimos, i: itens}), sem acento e no singular.
   Todas as palavras escritas precisam estar no item: no nome vale mais, depois na descrição, depois no resto. Item com o 6º valor vai para depois. */
const SKIP_TEXT="a o e as os um uma de da do das dos no na nos nas em para por com que como meu minha pitsense the an of and to in on for with my how what is el la los las un una y en del por con mi que qual quais quanto quanta tem much many does do it is are have cual cuales cuanto cuanta es tiene";
const words=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(w=>w.length<4?w:w.replace(/(c|s|z)oes$/,"$1ao").replace(LANG==="en"?/ies$/:/$^/,"y").replace(/s$/,""));
const SKIP=new Set(words(SKIP_TEXT)); // passa pela mesma conta das palavras escritas: "does" vira "doe"
// Quanto uma palavra escrita combina com as palavras de um texto: igual 1, começo 0.8, plural diferente 0.7. Sinônimo curto só vale igual.
const fits=(q,list,syn)=>{let best=0;for(const w of list){if(w===q)return 1;if(syn&&q.length<4)continue;if(w.startsWith(q))best=.8;else if(!best&&q.length>4&&w.length>3&&q.length-w.length<2&&q.startsWith(w))best=.7}return best};
function procurar(index,text){
  const all=words(text).filter(w=>w!=="pitsense"),some=all.filter(w=>!SKIP.has(w)),query=some.length?some:all;
  if(!query.length||query.join("").length<2)return[];
  index.w||=index.i.map(x=>[x[0],x[2],x[4].join(" ")].map(s=>words(s).filter(w=>w!=="pitsense")));
  index.g||=index.s.map(g=>g.map(w=>words(w)[0]));
  const same=query.map(q=>[...new Set(index.g.filter(g=>fits(q,g)===1).flat())].filter(w=>w!==q)),out=[];
  index.i.forEach((item,n)=>{let sum=0;
    for(let k=0;k<query.length;k++){let best=0;
      index.w[n].forEach((list,part)=>{const v=[100,30,10][part];best=Math.max(best,v*fits(query[k],list));for(const w of same[k])best=Math.max(best,v*.6*fits(w,list,true))});
      if(!best)return;sum+=best}
    const name=index.w[n][0].join(" ");if(name.startsWith(all.join(" ")))sum+=50;else if(name.startsWith(query.join(" ")))sum+=40; // "minhas corridas" vale mais com o "minhas"
    out.push([item[5]?sum/2:sum,n,item])});
  return out.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2]);
}
/* campo de visão: a conta, o desenho e o resultado; o gerador já escreve o exemplo na página. Medidas em cm, ângulos em graus.
   Limites do que a pessoa digita. O 21:9 dos monitores é, na medida, 43:18 (3440 x 1440). */
const FOV_LIM={pol:[15,100],dist:[30,200],ang:[0,90]},FOV_FMT={"16:9":16/9,"21:9":43/18,"32:9":32/9,"16:10":1.6},FOV_EX={n:3,pol:27,fmt:"16:9",dist:65,ang:55};
const fovNum=t=>/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t=String(t).trim())?+t.replace(",","."):NaN; // vírgula ou ponto
const fovLim=(k,v)=>Math.min(FOV_LIM[k][1],Math.max(FOV_LIM[k][0],v));
function fovCalc({n,pol,fmt,dist,ang}){
  const r=FOV_FMT[fmt],h=pol*2.54/Math.hypot(1,r),w=h*r,deg=x=>x*180/Math.PI,a=ang*Math.PI/180;
  const x=w/2+w*Math.cos(a),y=dist-w*Math.sin(a); // canto de fora da tela do lado, com os olhos em 0,0
  const hor=2*deg(Math.atan(w/2/dist));
  return{n,w,h,x,y,dist,ang,ver:2*deg(Math.atan(h/2/dist)),hor,tot:n===3?2*deg(Math.atan2(x,y)):hor};
}
const fovTx=(v,c=1)=>new Intl.NumberFormat(document.documentElement.lang,{minimumFractionDigits:c,maximumFractionDigits:c}).format(v);
function fovSvg(c){
  const three=c.n===3,mx=three?Math.max(c.x,c.w/2):c.w/2,low=three?Math.min(0,c.y):0,k=Math.min(3.4,364/(2*mx),226/(c.dist-low)),top=(260-(c.dist-low)*k)/2;
  const p=(x,y)=>`${(200+x*k).toFixed(1)} ${(top+(c.dist-y)*k).toFixed(1)}`,pts=[[-c.w/2,c.dist],[c.w/2,c.dist]];
  if(three){pts.unshift([-c.x,c.y]);pts.push([c.x,c.y])}
  const eye=p(0,0).split(" ");
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${three?_("Vista de cima: três telas em volta dos seus olhos"):_("Vista de cima: uma tela na frente dos seus olhos")}"><path d="${pts.map(q=>`M${p(0,0)}L${p(...q)}`).join("")}" fill="none" stroke="#3DC2FF" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M${pts.map(q=>p(...q)).join("L")}" fill="none" stroke="#FF6A1A" stroke-width="7" stroke-linejoin="round"/><circle cx="${eye[0]}" cy="${eye[1]}" r="9" fill="#F2F4F7"/></svg>`;
}
function fovHtml(c){
  const three=c.n===3,row=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;
  return `<p class="cap">${_("Campo de visão vertical")}</p><p class="big">${fovTx(c.ver,0)}°</p><p>${three?_("É o FOV para digitar no ACC sem o modo de tela tripla. Com esse modo ligado, o ACC faz a conta: digite nele a largura e o ângulo abaixo."):_("É o FOV para digitar no ACC.")}</p>`
   +(c.ver<10||c.ver>90?`<p>${_("Pelos guias da comunidade, o ajuste do jogo vai de 10° a 90°. Use o mais perto que ele deixar.")}</p>`:"")
   +`<dl>${row(_("Conta exata"),fovTx(c.ver)+"°")}${row(three?_("Horizontal, só a tela do meio"):_("Horizontal"),fovTx(c.hor)+"°")}${three?row(_("Horizontal, total das três telas"),fovTx(c.tot)+"°")+row(_("Largura de cada tela"),fovTx(c.w*10,0)+" mm")+row(_("Ângulo dos lados"),fovTx(c.ang,c.ang%1?1:0)+"°"):""}</dl>`;
}
const OUT=(ver,setup)=>({
 fovDes:fovSvg(fovCalc(FOV_EX)),fovRes:fovHtml(fovCalc(FOV_EX)),
 facts:[[OV.length,_("overlays")],[PW.length,_("cards de pit wall")],["18",_("vozes")],["3",_("idiomas")]].map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join(""),
 pillars:PIL.map(p=>`<a class="card link" href="${at(p[0])}">${shotHtml("inicio-"+p[0],p[1],"fit",SZ.thumb)}<h3>${p[1]}</h3><p>${p[2]}</p><span class="go">${_("Ver →")}</span></a>`).join(""),
 story:STORY.map((s,i)=>`<div class="st${i?"":" on"}" id="momento-${i+1}"><button type="button" aria-expanded="${!i}"><span>${s[0]}</span><b>${s[1]}</b></button><div class="pn"><p>${s[2]}</p>${s[4]?sayHtml(...s[4]):""}${s[5]?`<a class="go" href="${at(s[5])}">${f(_("Ver em {n} →"),NAMES[s[5]])}</a>`:""}${shotHtml(s[3],s[1])}</div></div>`).join(""),
 saysList:SAYS.map(s=>`<div class="card" id="fala-${s[3]}"><h3><span class="ico">${s[0]}</span>${s[1]}</h3><p>${s[2]}</p>${sayHtml(s[3],s[4])}</div>`).join(""),
 voices:VOICES.map(v=>`<div class="voice"><button class="play" type="button" data-voz="voz-${v[0]}" aria-label="${_("Ouvir")}">▶</button><div><b>${v[0][0].toUpperCase()+v[0].slice(1)}</b><span>${v[1]}</span></div></div>`).join(""),
 ovFilters:filHtml(OV,OV_CATS,_("Todos")),ovList:listHtml(OV,"overlay-"),pwFilters:filHtml(PW,PW_CATS,_("Todos os cards")),pwList:listHtml(PW,"card-"),
 stage:LAB.map(l=>`<img class="ov" data-ov="${l[0]}" alt="${ovName(l[0])}" title="${ovName(l[0])}" tabindex="0" draggable="false" loading="lazy" style="left:${l[1]}%;top:${l[2]}%;width:${l[3]}%"${l[4]?"":" hidden"} ${attrs("overlay-"+l[0],"30vw")}>`).join(""),
 labChips:LAB.map(l=>`<button type="button" data-ov="${l[0]}" aria-pressed="${!!l[4]}">${ovName(l[0])}</button>`).join("")+`<button type="button" class="back">${_("Voltar ao começo")}</button>`,
 verFacts:(all=>[[ver.pc.length,_("versões para Windows")],[ver.cel.length,_("versões do app de celular")],[verDate(all[all.length-1]),_("última versão")],[verDate(all[0]),_("primeira versão")]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join(""))([...ver.pc,...ver.cel].map(x=>x.d).filter(Boolean).sort()),
 verKinds:`<button type="button" data-k="pc" class="on" aria-pressed="true">${_("PitSense para Windows")}<span>${ver.pc.length}</span></button><button type="button" data-k="cel" aria-pressed="false">${_("App de celular")}<span>${ver.cel.length}</span></button>`,
 verList:verHtml(ver.pc.slice(0,10),"pc"),
 "#INSTALADOR":setup?f(_("Versão {n}"),setup.v)+" · "+verDate(setup.d)+" · "+f(_("cerca de {n} MB"),Math.round(setup.size/1e6))+". "+_("Depois de instalado, o PitSense se atualiza sozinho."):_("Sempre a versão mais recente. Depois de instalado, o PitSense se atualiza sozinho."),
 "#SHA":setup?.sha256?`<p class="sha">${_("Para quem quiser conferir o arquivo (SHA-256):")} <code>${setup.sha256}</code></p>`:"",
});
/* ---------- a página aberta ---------- */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
// Imagem de formato bem diferente da caixa (card alto, overlay pequeno): mostra inteira, sem cortar.
function fitOne(el){
  if(!el.dataset.r||!el.clientWidth)return;
  const bar=el.classList.contains("bare")||el.closest(".item")?0:26,W=el.clientWidth,r=+el.dataset.r,fixed="fit" in el.dataset;
  // A caixa desconta a barrinha de cima: nas seções grandes ela segue a imagem (não corta texto);
  // em cards e pares a área da imagem fica 16:10, para as linhas ficarem alinhadas.
  if(el.closest(".split,.head,.card,.step,.duo,.story,.gpg")&&!el.closest(".phone,.watch,.item,.box")){
    const ir=el.closest(".card,.step,.duo,.story,.gpg")||fixed?1.6:Math.min(2.4,Math.max(1,r));
    el.style.aspectRatio=`${W} / ${Math.round(W/ir+bar)}`;
  }
  if(fixed)return;
  const box=W/Math.max(1,el.clientHeight-bar);
  el.classList.toggle("fit",Math.abs(Math.log(r/box))>0.1);
}
// O convite do fim do catálogo ocupa as colunas que sobram na última linha (nenhuma: some).
const fillRow=l=>{const i=l.querySelector(".idea"),cols=getComputedStyle(l).gridTemplateColumns.split(" ").length,k=l.querySelectorAll(".item:not([hidden])").length%cols;if(!i)return;i.hidden=!k;i.style.gridColumn=k?`span ${cols-k}`:""};
const fitShots=()=>{$$(".shot[data-r]").forEach(fitOne);$$(".catalog").forEach(fillRow)};
addEventListener("resize",fitShots);fitShots();

/* copiar o e-mail; sem permissão, a pessoa copia da janelinha */
document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(!b)return;const m=b.dataset.copy;
 try{await navigator.clipboard.writeText(m)}catch{prompt(_("Copie o e-mail:"),m);return}
 const was=b.dataset.was||=b.textContent;b.textContent=_("Copiado");b.classList.add("ok");clearTimeout(b.t);
 b.t=setTimeout(()=>{b.textContent=was;b.classList.remove("ok")},2000)});

/* falas com botão de ouvir */
const AU=new Audio();AU.preload="none";let auBtn=null;
const auIcon=on=>{if(!auBtn)return;auBtn.textContent=on?"❚❚":"▶";auBtn.setAttribute("aria-label",on?_("Pausar"):_("Ouvir"));auBtn.closest(".quote,.voice,.audio")?.classList.toggle("on",on)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-voz]");if(!b)return;
 if(auBtn===b&&!AU.paused){AU.pause();return}
 if(auBtn!==b){auIcon(false);auBtn=b;AU.src=`audio/${b.dataset.voz}.wav`}
 AU.play().catch(()=>auIcon(false))});
AU.onplay=()=>auIcon(true);
AU.onpause=AU.onended=()=>{if(AU.paused)auIcon(false)};
if($("#voz")){const w=$("#voz .wave i");
 AU.ontimeupdate=()=>{w.style.width=(auBtn?.closest("#voz")&&!AU.ended&&AU.duration?AU.currentTime/AU.duration*100:0)+"%"}}

/* uma corrida com o PitSense */
$("#story")?.addEventListener("click",e=>{const b=e.target.closest(".st>button");if(!b)return;AU.pause();
 $$("#story .st").forEach(x=>{const on=x===b.parentElement;x.classList.toggle("on",on);x.firstElementChild.setAttribute("aria-expanded",on)});
 fitShots();b.scrollIntoView({block:"nearest"})});
/* e mais: os 6 primeiros, e o resto a pedido */
{const b=$("#maisAll");if(b)b.onclick=()=>{$("#maisList").classList.remove("few");b.remove();fitShots()}}

/* monte a sua tela: ligar, desligar e arrastar */
if($("#stage")){const S=$("#stage"),C=$("#labChips"),small=()=>innerWidth<=560;let z=1,was=small();
 const put=(o,x,y)=>{const mx=100-o.offsetWidth/S.clientWidth*100,my=100-o.offsetHeight/S.clientHeight*100;o.style.left=Math.max(0,Math.min(x,mx))+"%";o.style.top=Math.max(0,Math.min(y,my))+"%"};
 const count=()=>C.querySelectorAll("[data-ov]").forEach(b=>b.setAttribute("aria-pressed",!S.querySelector(`.ov[data-ov=${b.dataset.ov}]`).hidden));
 const reset=()=>{was=small();LAB.forEach(l=>{const [x,y,w,on]=was?l[5]:l.slice(1,5),o=S.querySelector(`.ov[data-ov=${l[0]}]`);o.hidden=!on;Object.assign(o.style,{left:x+"%",top:y+"%",width:w+"%",zIndex:1})});count()};
 C.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(!b.dataset.ov)return reset();const o=S.querySelector(`.ov[data-ov=${b.dataset.ov}]`);o.hidden=!o.hidden;o.style.zIndex=++z;put(o,parseFloat(o.style.left),parseFloat(o.style.top));count()};
 S.addEventListener("pointerdown",e=>{const o=e.target.closest(".ov");if(!o||e.button)return;e.preventDefault();o.focus({preventScroll:true});o.setPointerCapture(e.pointerId);o.classList.add("drag");o.style.zIndex=++z;
  const r=S.getBoundingClientRect(),b=o.getBoundingClientRect(),dx=e.clientX-b.left,dy=e.clientY-b.top;
  const move=m=>put(o,(m.clientX-dx-r.left)/r.width*100,(m.clientY-dy-r.top)/r.height*100),up=()=>{o.removeEventListener("pointermove",move);o.removeEventListener("pointerup",up);o.removeEventListener("pointercancel",up);o.classList.remove("drag")};
  o.addEventListener("pointermove",move);o.addEventListener("pointerup",up);o.addEventListener("pointercancel",up)});
 S.addEventListener("keydown",e=>{const o=e.target.closest(".ov"),d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!o||!d)return;e.preventDefault();put(o,parseFloat(o.style.left)+d[0],parseFloat(o.style.top)+d[1])});
 addEventListener("resize",()=>{if(small()!==was)reset()});if(was)reset()}

/* catálogos com filtro; clicar abre a janela de detalhe */
const D=$("#modal");let M={};
function catalog(list,cats,listEl,filEl,prefix,kind){
  if(!listEl)return;let cur="all";
  filEl.onclick=e=>{const b=e.target.closest("button");if(!b)return;cur=b.dataset.c;filEl.querySelectorAll("button").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});
   listEl.querySelectorAll(".item").forEach(x=>x.hidden=cur!=="all"&&x.dataset.c!==cur);fitShots()};
  listEl.onclick=e=>{const x=e.target.closest(".item");if(!x)return;const items=list.filter(o=>cur==="all"||o[1]===cur);openModal(items,items.findIndex(o=>o[0]===x.dataset.id),cats,prefix,kind)};
}
catalog(OV,OV_CATS,$("#ovList"),$("#ovFilters"),"overlay-",_("Overlay"));
catalog(PW,PW_CATS,$("#pwList"),$("#pwFilters"),"card-",_("Card do pit wall"));
document.addEventListener("keydown",e=>{const t=e.target;if((e.key==="Enter"||e.key===" ")&&t.matches?.('.item[role="button"],.shot img[role="button"]')){e.preventDefault();t.click()}});
function openModal(items,i,cats,prefix,kind){
  M={items,i,cats,prefix,kind};const o=items[i];
  $("#mShot").innerHTML=shotHtml(prefix+o[0],o[2],"fit","(max-width:980px) 92vw, 560px");
  $("#mCat").textContent=kind+" · "+cats.find(c=>c[0]===o[1])[1];
  $("#mName").textContent=o[2];$("#mDesc").textContent=o[3];
  $("#mPts").innerHTML=(o[4]||[]).map(p=>`<li>${p}</li>`).join("");
  zoomKeys();if(!D.open)D.showModal();
}
if(D){const step=d=>openModal(M.items,(M.i+d+M.items.length)%M.items.length,M.cats,M.prefix,M.kind);
 $("#mPrev").onclick=()=>step(-1);$("#mNext").onclick=()=>step(1);$("#mClose").onclick=()=>D.close();
 D.onclick=e=>{if(e.target===D)D.close()};
 D.addEventListener("keydown",e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)})}
/* ampliar uma tela (fora dos cards que abrem outra coisa) */
const Z=$("#zoom");
document.addEventListener("click",e=>{const img=e.target.closest(".shot img");if(!img||img.closest("a,.item"))return;
 const zi=Z.firstElementChild,[iw,ih]=IMG[img.dataset.img]||[img.naturalWidth,img.naturalHeight],r=iw/ih,pan=innerWidth<700&&r>1.15;
 zi.src=src(img.dataset.img);zi.alt=img.alt;Z.classList.toggle("pan",pan);
 zi.style.height=pan?Math.round(Math.min(innerHeight*.6,ih,innerWidth*2.6/r))+"px":"";
 Z.showModal();Z.scrollLeft=0});
Z.onclick=()=>Z.close();
const zoomKeys=()=>$$(".shot img:not([tabindex])").forEach(i=>{if(!i.closest("a,.item")){i.tabIndex=0;i.setAttribute("role","button")}});
zoomKeys();

/* novidades: as 10 primeiras já vêm na página; as outras, de versoes/IDIOMA.json (installer/site-versoes.mjs) */
let openVer=()=>false;
if($("#verList")){let kind="pc",all=false,data=null;const more=$("#verMore"),box=$("#verList");
 const draw=()=>{const l=data[kind];box.innerHTML=verHtml(all?l:l.slice(0,10),kind);more.hidden=all||l.length<=10;more.textContent=verMore(l.length)};
 const get=()=>data?Promise.resolve():fetch(`versoes/${LANG}.json`).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{data=d});
 const load=()=>get().then(draw).catch(()=>{box.innerHTML=`<p class="vmsg">${_("Não foi possível carregar as versões agora. Tente de novo em instantes.")}</p>`});
 const pick=k=>{kind=k;$$("#verKinds button").forEach(x=>{const on=x.dataset.k===k;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})};
 $("#verKinds").onclick=e=>{const b=e.target.closest("button");if(!b)return;all=false;pick(b.dataset.k);load()};
 more.onclick=()=>{all=true;load()};
 // #v0.29.0 ou #cel-v0.8.9: mostra a lista certa inteira e para na versão. Versão que não existe: a lista fica como está.
 openVer=id=>{const m=/^(cel-)?v(\d+\.[\d.]+)$/.exec(id);if(!m)return false;
  const show=()=>{const e=document.getElementById(id);if(e){e.classList.add("me");e.scrollIntoView({behavior:"instant"})}return !!e},k=m[1]?"cel":"pc";
  if(!show())get().then(()=>{if(!data[k].some(x=>x.v===m[2]))return;pick(k);all=true;draw();show()}).catch(()=>{});
  return true};
 // Copiar link: o endereço da versão, no idioma da página. Sem acesso à área de transferência, ele aparece na barra de endereço.
 box.addEventListener("click",e=>{const a=e.target.closest(".vlink");if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
  const done=()=>{a.textContent=_("Link copiado");a.classList.add("ok");clearTimeout(a.t);a.t=setTimeout(()=>{a.textContent=_("Copiar link");a.classList.remove("ok")},2000)},fail=()=>{location.href=a.href};
  navigator.clipboard?navigator.clipboard.writeText(a.href).then(done,fail):fail()})}

/* campo de visão: refaz a conta a cada tecla. Fora do limite, usa o limite e avisa; sem número, fica o último valor bom. */
if($("#fovBox")){const box=$("#fovBox"),F={pol:$("#fovPol"),dist:$("#fovDist"),ang:$("#fovAng")},ok={...FOV_EX};let wait=0;
 const say=(e,t)=>{if(e.textContent!==t)e.textContent=t};
 const run=(fix,first)=>{const n=+box.querySelector("[name=fovN]:checked").value,notes=[];
  $("#fovAngRow").hidden=n===1;
  for(const k in F){const el=F[k],v=fovNum(el.value),name=el.labels[0].textContent,lim=FOV_LIM[k];if(k==="ang"&&n===1)continue;
   if(!isNaN(v))ok[k]=fovLim(k,v);
   const bad=isNaN(v)||ok[k]!==v;el.setAttribute("aria-invalid",bad);
   if(bad)notes.push(name+": "+(isNaN(v)?_("digite um número."):f(f(_("aceita de {n} a {n}."),lim[0]),lim[1]))+" "+f(_("A conta usou {n}."),fovTx(ok[k],ok[k]%1?1:0)));
   if(fix&&bad){el.value=fovTx(ok[k],ok[k]%1?1:0);el.setAttribute("aria-invalid",false)}}
  const c=fovCalc({...ok,n,fmt:$("#fovFmt").value});
  $("#fovDes").innerHTML=fovSvg(c);$("#fovRes").innerHTML=fovHtml(c);
  // Leitor de tela e avisos: só quando a pessoa para de digitar. Ao abrir a página, nada é lido.
  clearTimeout(wait);wait=setTimeout(()=>{say($("#fovMsg"),notes.join(" "));if(!first)say($("#fovSay"),_("Campo de visão vertical")+": "+fovTx(c.ver,0)+"°")},fix?0:700)};
 box.addEventListener("input",()=>run(false));
 // Ao sair do campo, o valor fora do limite vira o limite.
 box.addEventListener("change",e=>{if(e.target.matches("[type=text]"))run(true)});
 run(true,true)} // o navegador pode ter guardado outros valores

/* vídeo: a página só tem o botão; o arquivo é baixado no clique, e toca com som */
{const F=$("#film"),v=F?.querySelector("video"),b=F?.querySelector(".play");
 if(F){b.hidden=false;b.onclick=()=>{v.muted=false;v.play().catch(()=>{})};v.onplay=()=>{b.hidden=true;AU.pause()};v.onended=()=>{b.hidden=false};
  AU.addEventListener("play",()=>v.pause())}}

/* busca: o índice só é baixado quando a janela abre, e o que a pessoa escreve não sai da página */
const B=$("#busca");
{const q=$("#bCampo"),L=$("#bLista"),msg=$("#bAviso"),ideas=$("#bIdeias");let idx=null,wait=null,cur=-1;
 const mark=i=>{const all=L.children;cur=all.length?(i+all.length)%all.length:-1;[...all].forEach((a,k)=>a.setAttribute("aria-selected",k===cur));if(cur<0)q.removeAttribute("aria-activedescendant");else{q.setAttribute("aria-activedescendant",all[cur].id);all[cur].scrollIntoView({block:"nearest",behavior:"instant"})}};
 const draw=()=>{const text=q.value.trim(),list=idx&&text?procurar(idx,text).slice(0,30):[],none=idx&&text.length>1&&!list.length;
  L.innerHTML=list.map((x,i)=>`<a role="option" id="bItem${i}" tabindex="-1" aria-selected="false" href="${esc(x[3])}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small></a>`).join("");
  L.scrollTop=0;q.setAttribute("aria-expanded",!!list.length);ideas.hidden=!!list.length;mark(list.length?0:-1);
  msg.textContent=none?_("Nada encontrado. Tente outra palavra, ou uma destas:"):""};
 const load=()=>{if(idx)return draw();wait||=fetch(`js/busca.${LANG}.json`,{cache:"no-cache"}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{idx=d;draw()}).catch(()=>{msg.textContent=_("Não foi possível abrir a busca agora. Tente de novo em instantes.")}).finally(()=>{wait=null})};
 const open=()=>{if(B.open)return;menu(false);B.showModal();q.focus();q.select();load()};
 $("#buscaBtn").onclick=$("#menuBusca").onclick=e=>{e.stopPropagation();open()};
 q.oninput=load;
 ideas.onclick=e=>{const b=e.target.closest("button");if(b){q.value=b.textContent;q.focus();load()}};
 q.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];
  if(d){e.preventDefault();if(L.children.length)mark(cur+d)}
  else if(e.key==="Enter"&&!e.isComposing){e.preventDefault();L.children[cur]?.click()}};
 B.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();B.close()}});
 B.onclick=e=>{if(e.target===B)B.close();const a=e.target.closest(".slist a");if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){B.close();if(a.href===location.href)goHash()}};
 $("#bFechar").onclick=()=>B.close();
 document.addEventListener("keydown",e=>{if(e.key==="/"&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!document.querySelector("dialog[open]")&&!e.target.closest?.("input,textarea,select")){e.preventDefault();open()}})}

/* como usar: a busca dos guias, e o nome do guia aberto na aba do navegador e no link dos idiomas */
{const f=$("#guiaCampo"),list=[...$$("#como .g")],name=document.title;
 if(f){const text=new Map(list.map(a=>[a,words(a.textContent+" "+(document.getElementById(a.hash.slice(1))?.textContent||""))]));
  const run=()=>{const q=words(f.value);list.forEach(a=>{a.hidden=!q.every(w=>fits(w,text.get(a)))});
   $$("#como .gset").forEach(s=>{s.hidden=!s.querySelector(".g:not([hidden])")});$("#guiaNada").hidden=list.some(a=>!a.hidden)};
  $("#guiaBusca").hidden=false;f.oninput=run;run();
  const open=()=>{fitShots();const g=document.querySelector(".guide:target"),h=g?"#"+g.id:"";document.title=g?g.querySelector("h2").textContent+" · PitSense":name;
   $$(".langs a").forEach(a=>{a.hash=h});if(!g&&f.value&&location.hash.startsWith("#grupo")){f.value="";run()}};
  addEventListener("hashchange",open);open()}}

/* fim como usar */
/* baixar: quem clica já vê o que o Windows vai perguntar */
$("#dl")?.addEventListener("click",()=>{$("#aviso").open=true});

/* idioma: a escolha fica guardada; quem não lê português recebe um convite, sem trocar de página sozinho */
const keep=v=>{try{localStorage.setItem("pitsense-lang",v)}catch(e){}};
$$(".langs a").forEach(a=>a.onclick=()=>keep(a.dataset.lang));
if(LANG==="pt"){let w=null;try{w=localStorage.getItem("pitsense-lang")}catch(e){}
 const ls=(navigator.languages||[navigator.language]).map(x=>String(x||"").slice(0,2).toLowerCase());
 if(!w)w=ls.includes("pt")?"pt":ls.find(x=>x==="en"||x==="es")||"en";
 if(w==="en"||w==="es"){const b=document.createElement("div"),a=document.createElement("a"),x=document.createElement("button");
  b.className="lbar";b.lang=w;a.href=$(`.langs a[data-lang=${w}]`).href;a.textContent=w==="en"?"Read this page in English →":"Leer esta página en español →";a.onclick=()=>keep(w);
  x.type="button";x.textContent="×";x.setAttribute("aria-label",w==="en"?"Close":"Cerrar");x.onclick=()=>{keep("pt");b.remove()};b.append(a,x);document.body.prepend(b)}}

/* menu completo: aparece quando as páginas não cabem na largura */
const MB=$("#menuBtn"),MP=$("#menu"),menu=on=>{MP.classList.toggle("on",on);MB.setAttribute("aria-expanded",on)};
MB.onclick=()=>menu(!MP.classList.contains("on"));
document.addEventListener("click",e=>{if(!e.target.closest("header")||e.target.closest("#menu a"))menu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
const fitTabs=()=>{const r=$("#tabrow"),t=$("#tabs"),b=t.querySelector("[aria-current]");r.classList.remove("over");r.classList.toggle("over",t.scrollWidth>t.clientWidth+1);
 if(b)t.scrollLeft+=b.getBoundingClientRect().left-t.getBoundingClientRect().left-(t.clientWidth-b.offsetWidth)/2};
addEventListener("resize",fitTabs);fitTabs();document.fonts?.ready.then(fitTabs);
/* endereço com #parte, ao abrir a página e ao trocar: acerta o ponto depois de medir as imagens, e abre o que estiver fechado */
function goHash(){
  $$(".ver.me").forEach(x=>x.classList.remove("me"));
  const id=location.hash.slice(1);if(!id||openVer(id))return;
  const e=document.getElementById(id);if(!e)return;
  if(e.tagName==="DETAILS")e.open=true;
  if(e.closest(".few"))$("#maisAll")?.click();
  if(e.matches(".st:not(.on)"))e.firstElementChild.click();
  if(e.matches(".item[hidden]"))e.parentElement.previousElementSibling.querySelector("button").click();
  e.scrollIntoView({behavior:"instant"});
  if(e.matches(".item"))e.click();
}
addEventListener("hashchange",()=>{D.close();B.close();goHash()});goHash();
