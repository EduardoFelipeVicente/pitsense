/* ---------- textos: _(texto entre aspas) marca o que o installer/site-i18n.mjs traduz nas páginas en/ e es/ ---------- */
const _=s=>s,f=(s,n)=>s.replace("{n}",n),LANG=document.documentElement.lang.slice(0,2);
/* ---------- páginas: endereço de cada assunto (o gerador escreve) ---------- */
const URLS=/*URLS*/{"inicio":"es/","overlays":"es/overlays/","virtual":"es/ingeniero-virtual/","equipe":"es/equipo/","estrategia":"es/estrategia/","analise":"es/analisis/","celular":"es/celular/","como":"es/como-usar/","fov":"es/campo-de-vision/","baixar":"es/descargar/","versoes":"es/novedades/","privacidade":"es/privacidad/","termos":"es/terminos/"}/*FIM*/,PART={real:"equipe",pitwall:"equipe",cards:"equipe",historico:"analise",voltas:"analise",faq:"baixar",testadores:"baixar",precos:"baixar",mais:"inicio",corrida:"inicio",experimente:"overlays"};
const at=(go,to)=>PART[go]?URLS[PART[go]]+"#"+go:URLS[go]+(to?"#"+to:"");
/* ---------- overlays (nomes e descrições do app) ---------- */
const OV_CATS=[["pos",_("Posiciones")],["tempo",_("Tiempos")],["carro",_("Coche")],["trafego",_("Tráfico")],["pista",_("Pista")],["eng",_("Ingeniero y piloto")],["pc",_("Ordenador")]];
const OV=[
 ["relative","pos",_("Relativos"),_("Quién está cerca de ti en pista, delante y detrás, sin importar la posición en carrera."),[_("Diferencia en segundos con cada coche"),_("Color de la clase en carreras multiclase"),_("Ideal para saber con quién peleas de verdad"),_("Marca a los pilotos como rival, amigo o atención y ve el símbolo junto al nombre")]],
 ["relativesimple","pos",_("Relativos simples"),_("Solo posición, nombre y distancia de quien está cerca de ti en pista, en letras grandes."),[_("Lectura rápida, sin apartar la vista de la pista"),_("Bueno para pantallas pequeñas")],1],
 ["standings","pos",_("Clasificación"),_("Posiciones de la sesión con gaps, tiempos y paradas, general o por clase."),[_("Gap al líder e intervalo"),_("Última y mejor vuelta, número de paradas"),_("General o solo tu clase"),_("Marca a los pilotos como rival, amigo o atención y ve el símbolo junto al nombre")]],
 ["standingssimple","pos",_("Clasificación simple"),_("Solo posición, nombre y distancia: los primeros y los coches a tu alrededor en la carrera."),[_("Los primeros y tus vecinos"),_("Letras grandes")],1],
 ["trackbar","pos",_("Franja de pista"),_("Todos los coches en una franja según su posición en la vuelta, en el color de su clase, contigo y tus rivales directos marcados."),[_("Ve toda la parrilla de un vistazo"),_("Rivales directos destacados"),_("Coches en boxes marcados")]],
 ["delta","tempo",_("Delta"),_("Diferencia con tu mejor vuelta, con barra y tiempos."),[_("Barra verde o roja en vivo"),_("Puede comparar con la mejor, la última, una vuelta de referencia o la de un amigo"),_("El color puede mostrar si estás ganando o perdiendo ahora")]],
 ["sectors","tempo",_("Sectores"),_("Tus sectores contra el coche de delante, el de detrás y el mejor de la sesión: dónde ganas y pierdes tiempo."),[_("Comparación con rivales directos"),_("Mejor sector de la sesión")]],
 ["minisectors","tempo",_("Minisectores"),_("La vuelta en 24 trozos de colores (morado, verde, amarillo) y cuánto ganaste o perdiste en la última curva frente a tu mejor vuelta."),[_("24 trozos por vuelta"),_("Resultado de la última curva al instante"),_("También pintado en el mapa del circuito")]],
 ["laps","tempo",_("Vueltas"),_("Tus últimas vueltas con tiempo, diferencia con la mejor y combustible gastado."),[_("Constancia vuelta a vuelta"),_("Consumo de cada vuelta")]],
 ["session","tempo",_("Sesión"),_("Tipo de sesión, tiempo o vueltas restantes, vuelta, posición, hora del día y stint."),[_("Todo lo de la sesión en un solo bloque"),_("Hora del día en pista")]],
 ["simpledash","carro",_("Panel simplificado"),_("Marcha con anillo de revoluciones, luces de cambio, velocidad, posición y tres bloques de información a tu elección."),[_("Anillo de RPM alrededor de la marcha"),_("Tres bloques que eliges tú")],1],
 ["dashboard","carro",_("Panel avanzado"),_("Luces de cambio, marcha, ayudas, combustible, tiempos, avisos del coche y neumáticos en un solo panel."),[_("Panel de carrera completo"),_("Avisos del coche destacados")]],
 ["inputs","carro",_("Inputs"),_("Pedales, gráfico de los últimos segundos, volante, marcha y RPM, en bloques que tú organizas."),[_("Acelerador, freno y embrague"),_("Gráfico de los últimos segundos"),_("Bloques que tú reorganizas")]],
 ["gforce","carro",_("Círculo de G"),_("Fuerza G al frenar, en curva y al acelerar, con estela, máximo y los neumáticos que deslizan."),[_("Estela de los últimos segundos"),_("Máximo en cada dirección")]],
 ["brakegrip","carro",_("Freno y tracción"),_("Las 4 ruedas con la presión de freno, rojas cuando se bloquean y amarillas cuando patinan, con ABS, TC y el conteo de la vuelta."),[_("Rueda bloqueada en rojo"),_("Rueda patinando en amarillo"),_("Cuántas veces en la vuelta")]],
 ["balance","carro",_("Equilibrio del coche"),_("Medidor de subviraje y sobreviraje en vivo, media de la vuelta y equilibrio en cada curva."),[_("Medidor en vivo"),_("Tabla por curva para el reglaje")]],
 ["tyres","carro",_("Neumáticos y frenos"),_("El cochecito: presión, temperatura de neumáticos y frenos y desgaste de pastillas y discos en las cuatro ruedas."),[_("Temperatura del neumático y del freno, con el rango que elijas"),_("Presión actual y en frío sugerida"),_("Desgaste en % y por hora")]],
 ["tyressimple","carro",_("Neumáticos y frenos simples"),_("Cuatro ruedas con la temperatura del neumático y del freno: azul frío, verde en su punto, rojo caliente."),[_("Solo colores: frío, en su punto, caliente")],1],
 ["damage","carro",_("Daños"),_("El dibujo del coche con las partes golpeadas en color y cuánto tarda la reparación en la parada."),[_("Carrocería y suspensión, rueda por rueda"),_("Segundos de reparación")]],
 ["fuel","carro",_("Combustible"),_("Consumo medio, lo que queda y cuánto repostar."),[_("Vueltas que quedan"),_("Cuánto repostar en la próxima parada")]],
 ["fuelsimple","carro",_("Combustible simple"),_("Litros en el tanque, vueltas que quedan y cuánto falta para terminar la carrera."),[_("Tres números grandes")],1],
 ["pitassist","carro",_("Asistente de boxes"),_("En el pit lane: limitador, velocidad, lo que está en el MFD, parada obligatoria, ventana y dónde vuelves a pista."),[_("Aviso de limitador"),_("Lo que está marcado en el MFD"),_("Dónde vuelves a pista")]],
 ["radar","trafego",_("Radar"),_("Coches alrededor del tuyo vistos desde arriba y en el color de su clase, con el lado encendido cuando alguien está al lado y aviso de quien llega rápido por detrás."),[_("Vista desde arriba, con el número del coche"),_("Flecha para quien llega rápido")]],
 ["blindspot","trafego",_("Punto ciego"),_("Dos barras laterales que se encienden cuando hay un coche a tu lado."),[_("Discreto, en los bordes de la pantalla"),_("Separado en las tres pantallas")]],
 ["overtake","trafego",_("Adelantamiento"),_("Avisa cuando alguien llega rápido por detrás, se acerca un coche de clase más rápida o te van a doblar."),[_("Aviso antes de que te sorprendan")]],
 ["traffic","trafego",_("Aviso de tráfico"),_("Avisa quién de otra clase llega por detrás y a quién de otra clase vas a alcanzar, con el tiempo que falta."),[_("Hecho para carreras multiclase"),_("Tiempo hasta el encuentro")]],
 ["rejoin","trafego",_("¿Puedo volver?"),_("Después de un trompo o una salida de pista: espera, casi o libre, según el tiempo de quien viene llegando. Solo aparece en ese momento."),[_("Cuántos coches vienen y en cuántos segundos"),_("El ingeniero también lo dice"),_("La decisión es tuya: no ve césped, grava ni muros")]],
 ["qualygap","trafego",_("Espacio en clasificación"),_("En la vuelta de salida de la clasificación: aguantar, dejar pasar o empezar la vuelta, con quién está cerca y el tiempo que queda."),[_("Tú y los coches cercanos en una franja"),_("Cuántas vueltas puedes empezar todavía"),_("Desaparece cuando empieza la vuelta rápida")]],
 ["flags","pista",_("Banderas"),_("Bandera actual destacada, con lo que pide, y los sectores con amarilla."),[_("Lo que pide la bandera"),_("Sectores con amarilla")]],
 ["weather","pista",_("Clima"),_("Lluvia ahora y previsión a 10 y 30 minutos, temperaturas, agarre y viento."),[_("Previsión a 10 y 30 minutos"),_("Aire, pista y agarre")]],
 ["map","pista",_("Mapa del circuito"),_("Trazado del circuito con la posición de todos los coches. El dibujo aparece tras tu primera vuelta."),[_("Puede seguir tu coche con zoom"),_("Minisectores pintados en el trazado")]],
 ["events","pista",_("Feed de eventos"),_("Accidentes, penalizaciones y vueltas rápidas de la sesión, el más nuevo arriba, con filtros por clase y por coches cercanos."),[_("Filtro por clase"),_("Solo los coches cerca de ti")]],
 ["radio","eng",_("Radio del ingeniero"),_("Mensajes que el ingeniero envía desde el pit wall, también dichos con voz de radio."),[_("Texto de lo que dijo el ingeniero"),_("Mensajes del ingeniero real")]],
 ["goals","eng",_("Objetivos"),_("Las metas que elegiste en la práctica y cuánto falta en cada una. Sin ninguna elegida, no aparece."),[_("Hasta tres metas"),_("Una barra de progreso en cada una")]],
 ["connect","eng",_("Solicitud de conexión"),_("Quién quiere recibir tus datos ahora, y cómo responder sin salir del juego: desde el volante, o por voz. Solo aparece cuando alguien lo pide."),[_("El nombre del PC que lo pide"),_("Sin respuesta, nadie entra")]],
 ["commands","eng",_("Comandos"),_("Lo que PitSense está ejecutando en el juego: el comando, quién lo pidió y si funcionó. Desaparece solo después del último comando."),[_("Hecho, enviado o fallido, con el motivo"),_("Tiempo de la grabación para encontrar el momento después")]],
 ["heartrate","eng",_("Pulsaciones"),_("Tus pulsaciones desde el reloj (PitSense Watch), con media, mínimo, máximo y gráfico de los últimos minutos."),[_("Gráfico de los últimos minutos"),_("Media, mínimo y máximo")]],
 ["pcsimple","pc",_("PC simple"),_("Lo básico de tu ordenador en una franja pequeña: FPS, tarjeta gráfica, procesador y memoria."),[_("En línea o en columna"),_("Se pone amarillo o rojo cerca del límite")],1],
 ["pcfull","pc",_("PC completo"),_("Cada dato de tu ordenador con gráfico y los números actual, mínimo, medio y máximo. Tú eliges cuáles aparecen."),[_("Hasta 13 datos, cada uno con su gráfico"),_("Temperatura, energía, uso y memoria"),_("Los FPS y la temperatura del procesador usan un medidor opcional")]],
];

/* ---------- cards do pit wall ---------- */
const PW_CATS=[["corrida",_("Carrera")],["carro",_("Coche y conducción")],["estr",_("Estrategia")],["equipe",_("Equipo e historial")]];
const PW=[
 ["standings","corrida",_("Clasificación"),_("Posiciones con clase, coche, vueltas, gap al líder, intervalo, última y mejor vuelta, paradas y neumáticos.")],
 ["relative","corrida",_("Relativo"),_("Coches justo delante y detrás en pista, con la diferencia en segundos.")],
 ["timing","corrida",_("Vuelta actual"),_("Vuelta actual, prevista, última, mejor, sector, récord del historial, delta y mejores sectores.")],
 ["sessionbox","corrida",_("Sesión"),_("Posición, vuelta, tiempo restante, gaps, penalización, parada obligatoria, stint y ventana de pit.")],
 ["clockbig","corrida",_("Reloj"),_("Tiempo restante, hora en pista y vuelta, en números grandes.")],
 ["lane","corrida",_("Franja de pista"),_("Todos los coches en una franja según su posición en la vuelta, con los coches en boxes.")],
 ["map","corrida",_("Mapa en vivo"),_("Mapa del circuito con la posición de los coches.")],
 ["battle","corrida",_("Batalla"),_("Coche de delante y de detrás: diferencia, cuánto cambia por vuelta y en cuántas vueltas alcanza.")],
 ["compare","corrida",_("Comparar pilotos"),_("Elige coches y compara última vuelta, mejor vuelta, sectores, diferencia en pista y tendencia.")],
 ["pace","corrida",_("Ritmo de los rivales"),_("Media de las últimas vueltas de los rivales cerca de ti.")],
 ["gaps","corrida",_("Diferencias vuelta a vuelta"),_("Gráfico de la diferencia con el coche de delante y el de detrás.")],
 ["traffic","corrida",_("Tráfico multiclase"),_("Quién llega por detrás, a quién vas a alcanzar, coches a ±5 s y coches en boxes.")],
 ["feed","corrida",_("Feed de eventos"),_("Accidentes, penalizaciones, vueltas rápidas, bandera verde y fin de la sesión.")],
 ["records","corrida",_("Récords"),_("Mejor vuelta, vuelta ideal, media de las 5 mejores, mejores sectores y vueltas grabadas.")],
 ["tyres","carro",_("Neumáticos y frenos"),_("Temperatura, presión y desgaste de los 4 neumáticos y frenos.")],
 ["brakes","carro",_("Freno y tracción"),_("Presión por rueda, bloqueos, patinazos, pico y duración de la frenada, ABS y TC.")],
 ["balance","carro",_("Equilibrio por curva"),_("Medidor en vivo, media de la vuelta, vuelta anterior y tabla por curva.")],
 ["drive","carro",_("Conducción"),_("Pedales, volante y velocidad de la vuelta en un gráfico.")],
 ["systems","carro",_("Electrónica"),_("TC, ABS, mapa del motor y electrónica.")],
 ["damage","carro",_("Daños"),_("Daños en la carrocería y la suspensión.")],
 ["delta","carro",_("Delta en vivo"),_("Diferencia en vivo con la mejor vuelta y los 3 sectores en color.")],
 ["laps","carro",_("Vueltas de la sesión"),_("Tiempos de vuelta de la sesión.")],
 ["consist","carro",_("Consistencia"),_("Desviación, diferencia entre la mejor y la peor, mejor serie de 5 y gráfico de vueltas.")],
 ["heart","carro",_("Pulsaciones"),_("Pulsaciones del piloto desde el reloj, con media, mínimo, máximo y gráfico de 15 minutos.")],
 ["pc","carro",_("PC del piloto"),_("FPS, tarjeta gráfica, procesador y memoria del ordenador del piloto, con gráficos de FPS y de temperatura.")],
 ["pcalert","carro",_("Alerta del PC"),_("Verde mientras el ordenador del piloto está bien. Rojo, con el valor, cuando supera el límite.")],
 ["pcwatch","carro",_("Avisos del PC"),_("Cuánto falta para el límite en cada dato del ordenador del piloto, y qué lo superó en esta sesión.")],
 ["fuel","estr",_("Combustible"),_("Media, vueltas restantes, autonomía, lo necesario hasta el final, cuánto repostar y ahorro para no parar.")],
 ["plan","estr",_("Plan de parada"),_("Combustible, neumáticos y presiones de la próxima parada.")],
 ["timeline","estr",_("Línea de tiempo hasta el final"),_("Ventana de parada, combustible y fin del stint hasta el final de la carrera.")],
 ["tyreplan","estr",_("Estimación de desgaste"),_("Estimación del desgaste de los neumáticos hasta el final.")],
 ["rejoin","estr",_("Si paras ahora"),_("Posición en la que vuelves si paras ahora.")],
 ["pits","estr",_("Movimiento de pit"),_("Quién está en boxes ahora, dónde vuelves y el historial de paradas.")],
 ["stint","estr",_("Stint y piloto"),_("Vueltas en el stint, ritmo medio, mejor del stint, consistencia, tiempo de piloto y paradas.")],
 ["swap","estr",_("Cambio de piloto"),_("Cuándo cambiar, combustible, neumáticos, reparación, pista, rivales y la lista de lo que hay que hacer en la parada.")],
 ["stints","estr",_("Plan y pilotos"),_("Próxima parada, peticiones y la tabla del plan por stint.")],
 ["stops","estr",_("Comparar paradas"),_("Para cada vuelta posible: dónde vuelves, coche de delante y de detrás, tráfico y cuánto repostar.")],
 ["radio","equipe",_("Radio"),_("Botones y mensaje libre para hablar con el piloto, y sus respuestas en la misma lista.")],
 ["pitplan","equipe",_("Plan de boxes"),_("Envía combustible y neumáticos de la próxima parada. El piloto acepta o rechaza con el botón.")],
 ["englog","equipe",_("Registro del ingeniero"),_("Todo lo que dijo el ingeniero por radio, con la hora.")],
 ["racelog","equipe",_("Historial de la carrera"),_("Paradas, toques, sanciones, posiciones y banderas de tu carrera, vuelta a vuelta.")],
 ["flags","equipe",_("Banderas e incidentes"),_("Bandera actual, penalización, vuelta válida, vueltas inválidas e historial.")],
 ["weather","equipe",_("Clima"),_("Aire, pista, agarre, lluvia ahora, en 10 y 30 minutos, viento y condición.")],
];

/* ---------- o que o engenheiro virtual fala: [ícone, assunto, explicação, áudio, fala] ---------- */
const SAYS=[
 ["⛽",_("Combustible y paradas"),_("Consumo, vueltas que alcanza, cuánto repostar y qué hacer en cada parada."),"combustivel",_("Combustible solo para 2 vueltas más. Para antes.")],
 ["🛞",_("Neumáticos y frenos"),_("Desgaste, temperatura, neumáticos fríos, presiones fuera de rango y freno demasiado caliente o frío."),"pneus",_("Sobran 0,6 psi en caliente. En la parada, baja eso en frío.")],
 ["🏁",_("Rivales y gaps"),_("A quién alcanzas, quién te alcanza, ritmo y rival entrando en boxes."),"rivais",_("Alcanzas al 44 en 5 vueltas. Le sacas 3 décimas por vuelta.")],
 ["🚩",_("Banderas, sanciones y daños"),_("Sanción con el motivo, limitador olvidado, coche parado delante y el coste del daño."),"bandeiras",_("Coche parado delante, a unos 300 metros. Cuidado.")],
 ["🌧️",_("Clima"),_("Lluvia en camino, pista secándose y el momento de cambiar a lluvia o a seco."),"clima",_("Llega lluvia en 10 minutos, revisa el compuesto.")],
 ["🏆",_("Final y resistencia"),_("Aviso antes del final del stint y un resumen hablado al final de la carrera."),"fim",_("Fin de carrera: P3. Saliste P8, ganaste 5 posiciones. Carrera limpia, sin toques. Mejor vuelta 1 minuto y 48,4. Gran carrera, enhorabuena.")],
];
const FALA={spotter:_("¡Izquierda! Izquierda libre."),dica:_("Consejo: en Lesmo 1 pierdes 0,24 de media frente a tu mejor ahí. Frenas 12 metros antes que tu referencia. Puede ser la causa.")};

/* ---------- exemplo: uma corrida com o PitSense. As falas (aqui e no resto do site) são as frases do app, com números de exemplo;
   os áudios em audio/ foram feitos com as mesmas vozes e o mesmo efeito de rádio ---------- */
const STORY=[
 [_("Antes de la carrera"),_("Todo listo en una pantalla"),_("En PREPARAR › ESTRATEGIA, elige el tipo de carrera. PitSense revisa el juego, los overlays, el ingeniero y el plan, y muestra solo lo que falta."),"passo-preparar"],
 [_("En la parrilla"),_("El briefing"),_("Duración, paradas, litros y a quién vigilar: en pantalla, en el celular o hablado solo antes de la salida."),"virtual-briefing",["briefing",_("Carrera de 60 minutos, unas 33 vueltas. 1 parada. Sal con 63 litros. Vigila al 44: sale detrás y fue 2 décimas más rápido.")],"virtual"],
 [_("Vuelta 1"),_("Alguien a tu lado"),_("En la salida no da tiempo a mirar el espejo. El spotter habla al instante, y el Radar y el Punto ciego muestran el mismo coche."),"virtual-spotter",["spotter",_("¡Izquierda! Izquierda libre.")],"virtual"],
 [_("Vuelta 13"),_("A la caza del coche de delante"),_("Los overlays muestran la diferencia. El ingeniero hace la cuenta: cuánto recortas por vuelta y cuándo lo alcanzas."),"inicio-abertura",["rivais",_("Alcanzas al 44 en 5 vueltas. Le sacas 3 décimas por vuelta.")],"overlays"],
 [_("Vuelta 17"),_("La parada en boxes"),_("El ingeniero del equipo envía el plan, lo aceptas con un botón del volante y PitSense ajusta el MFD, la pantalla de boxes de ACC."),"real-plano",["boxpronto",_("Box listo: 48 litros.")],"real"],
 [_("Bandera a cuadros"),_("El resultado"),_("El resumen se oye en la radio, y la tarjeta de la carrera queda lista para guardar, copiar o enviar a Discord."),"mais-cartao",["fim",_("Fin de carrera: P3. Saliste P8, ganaste 5 posiciones. Carrera limpia, sin toques. Mejor vuelta 1 minuto y 48,4. Gran carrera, enhorabuena.")]],
 [_("Después"),_("Dónde quedó el tiempo"),_("El informe señala la curva, cuánto cuesta por vuelta y qué entrenar, con una meta en números."),"analise-relatorio",null,"analise"],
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
const sayHtml=(id,text)=>`<div class="quote"><button class="play" type="button" data-voz="${LANG}-${id}" aria-label="${_("Escuchar")}">▶</button><span>“${text}”</span></div>`;
const NAMES={overlays:_("Overlays"),virtual:_("Ingeniero virtual"),real:_("Ingeniero real"),analise:_("Análisis")};
const PIL=[["overlays",_("Overlays"),f(_("{n} ventanas sobre el juego, cada una explicada."),OV.length)],["virtual",_("Ingeniero virtual"),_("Radio con voz, spotter y práctica.")],["real",_("Ingeniero real"),_("Voz, mensajes y plan de boxes, incluso a distancia.")],["pitwall",_("Pit wall"),f(_("{n} tarjetas para el equipo, incluso en la TV."),PW.length)],["estrategia",_("Estrategia"),_("Combustible, neumáticos y resistencia en vivo.")],["historico",_("Historial"),_("Cada carrera grabada, vuelta a vuelta.")],["analise",_("Análisis"),_("Curva a curva, con informe.")],["celular",_("Celular y reloj"),_("Boxes desde el celular y pulsaciones.")]];
const VOICES=[["cadu",_("Portugués")],["alex",_("Portugués")],["dora",_("Portugués")],["dave",_("Español")],["lucas",_("Inglés y español")],["sofia",_("Inglés y español")],["claude",_("Español")],["emma",_("Inglés")],["marco",_("Inglés")],["john",_("Inglés")],["norman",_("Inglés")],["bryce",_("Inglés")]];
const listHtml=(list,prefix)=>list.map(o=>`<div class="item" id="${prefix==="card-"?"card":"ov"}-${o[0]}" tabindex="0" role="button" data-id="${o[0]}" data-c="${o[1]}">${shotHtml(prefix+o[0],o[2],"fit",SZ.thumb)}<div class="tx"><h4>${o[2]}${o[5]?' <span class="badge o">'+_("simple")+'</span>':""}</h4><p>${o[3]}</p></div></div>`).join("")+`<div class="idea" hidden><b>${_("¿Falta alguno?")}</b><span>${_("Envía tu idea desde la app, en Feedback. La respuesta llega por ahí.")}</span></div>`;
const filHtml=(list,cats,all)=>[["all",all],...cats].map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${c[0]==="all"}"${c[0]==="all"?' class="on"':""}>${c[1]}<span>${c[0]==="all"?list.length:list.filter(o=>o[1]===c[0]).length}</span></button>`).join("");
const ovName=id=>OV.find(o=>o[0]===id)[2];
/* novidades: usado também na página aberta, para mostrar todas */
const verDate=s=>{if(!s)return"";const [y,m,d]=s.split("-").map(Number);return new Intl.DateTimeFormat(document.documentElement.lang,{day:"numeric",month:"short",year:"numeric"}).format(new Date(y,m-1,d))};
// kind: "pc" ou "cel". Cada versão tem o próprio endereço: novidades/#v0.29.0 no PC e novidades/#cel-v0.8.9 no celular.
const verId=(v,kind)=>(kind==="cel"?"cel-v":"v")+v;
const verHtml=(list,kind)=>list.map((x,i)=>`<div class="ver" id="${verId(x.v,kind)}"><div class="vh"><b>${esc(x.v)}</b><span class="d">${verDate(x.d)}</span>${i?"":`<span class="badge o">${_("más reciente")}</span>`}<a class="vlink" href="${at("versoes")}#${verId(x.v,kind)}" aria-live="polite">${_("Copiar enlace")}</a></div><ul class="pts">${x.n.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`).join("");
const verMore=n=>f(_("Mostrar las {n} versiones"),n);
const KINDS={ov:_("Overlay"),pw:_("Tarjeta del pit wall"),say:_("Frase del ingeniero"),story:_("Ejemplo de carrera"),voice:_("Voz del ingeniero"),faq:_("Duda")};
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
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${three?_("Vista desde arriba: tres pantallas alrededor de tus ojos"):_("Vista desde arriba: una pantalla delante de tus ojos")}"><path d="${pts.map(q=>`M${p(0,0)}L${p(...q)}`).join("")}" fill="none" stroke="#3DC2FF" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M${pts.map(q=>p(...q)).join("L")}" fill="none" stroke="#FF6A1A" stroke-width="7" stroke-linejoin="round"/><circle cx="${eye[0]}" cy="${eye[1]}" r="9" fill="#F2F4F7"/></svg>`;
}
function fovHtml(c){
  const three=c.n===3,row=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;
  return `<p class="cap">${_("Campo de visión vertical")}</p><p class="big">${fovTx(c.ver,0)}°</p><p>${three?_("Es el FOV para escribir en el ACC sin el modo de triple pantalla. Con ese modo activado, el ACC hace la cuenta: pon en él el ancho y el ángulo de abajo."):_("Es el FOV para escribir en el ACC.")}</p>`
   +(c.ver<10||c.ver>90?`<p>${_("Según las guías de la comunidad, el ajuste del juego va de 10° a 90°. Usa el más cercano que permita.")}</p>`:"")
   +`<dl>${row(_("Resultado exacto"),fovTx(c.ver)+"°")}${row(three?_("Horizontal, solo la pantalla del medio"):_("Horizontal"),fovTx(c.hor)+"°")}${three?row(_("Horizontal, total de las tres pantallas"),fovTx(c.tot)+"°")+row(_("Ancho de cada pantalla"),fovTx(c.w*10,0)+" mm")+row(_("Ángulo lateral"),fovTx(c.ang,c.ang%1?1:0)+"°"):""}</dl>`;
}
const OUT=(ver,setup)=>({
 fovDes:fovSvg(fovCalc(FOV_EX)),fovRes:fovHtml(fovCalc(FOV_EX)),
 facts:[[OV.length,_("overlays")],[PW.length,_("tarjetas de pit wall")],["18",_("voces")],["3",_("idiomas")]].map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join(""),
 pillars:PIL.map(p=>`<a class="card link" href="${at(p[0])}">${shotHtml("inicio-"+p[0],p[1],"fit",SZ.thumb)}<h3>${p[1]}</h3><p>${p[2]}</p><span class="go">${_("Ver →")}</span></a>`).join(""),
 story:STORY.map((s,i)=>`<div class="st${i?"":" on"}" id="momento-${i+1}"><button type="button" aria-expanded="${!i}"><span>${s[0]}</span><b>${s[1]}</b></button><div class="pn"><p>${s[2]}</p>${s[4]?sayHtml(...s[4]):""}${s[5]?`<a class="go" href="${at(s[5])}">${f(_("Ver en {n} →"),NAMES[s[5]])}</a>`:""}${shotHtml(s[3],s[1])}</div></div>`).join(""),
 saysList:SAYS.map(s=>`<div class="card" id="fala-${s[3]}"><h3><span class="ico">${s[0]}</span>${s[1]}</h3><p>${s[2]}</p>${sayHtml(s[3],s[4])}</div>`).join(""),
 voices:VOICES.map(v=>`<div class="voice"><button class="play" type="button" data-voz="voz-${v[0]}" aria-label="${_("Escuchar")}">▶</button><div><b>${v[0][0].toUpperCase()+v[0].slice(1)}</b><span>${v[1]}</span></div></div>`).join(""),
 ovFilters:filHtml(OV,OV_CATS,_("Todos")),ovList:listHtml(OV,"overlay-"),pwFilters:filHtml(PW,PW_CATS,_("Todas las tarjetas")),pwList:listHtml(PW,"card-"),
 stage:LAB.map(l=>`<img class="ov" data-ov="${l[0]}" alt="${ovName(l[0])}" title="${ovName(l[0])}" tabindex="0" draggable="false" loading="lazy" style="left:${l[1]}%;top:${l[2]}%;width:${l[3]}%"${l[4]?"":" hidden"} ${attrs("overlay-"+l[0],"30vw")}>`).join(""),
 labChips:LAB.map(l=>`<button type="button" data-ov="${l[0]}" aria-pressed="${!!l[4]}">${ovName(l[0])}</button>`).join("")+`<button type="button" class="back">${_("Volver al inicio")}</button>`,
 verFacts:(all=>[[ver.pc.length,_("versiones para Windows")],[ver.cel.length,_("versiones de la app del celular")],[verDate(all[all.length-1]),_("última versión")],[verDate(all[0]),_("primera versión")]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join(""))([...ver.pc,...ver.cel].map(x=>x.d).filter(Boolean).sort()),
 verKinds:`<button type="button" data-k="pc" class="on" aria-pressed="true">${_("PitSense para Windows")}<span>${ver.pc.length}</span></button><button type="button" data-k="cel" aria-pressed="false">${_("App de celular")}<span>${ver.cel.length}</span></button>`,
 verList:verHtml(ver.pc.slice(0,10),"pc"),
 "#INSTALADOR":setup?f(_("Versión {n}"),setup.v)+" · "+verDate(setup.d)+" · "+f(_("unos {n} MB"),Math.round(setup.size/1e6))+". "+_("Una vez instalado, PitSense se actualiza solo."):_("Siempre la versión más reciente. Una vez instalado, PitSense se actualiza solo."),
 "#SHA":setup?.sha256?`<p class="sha">${_("Para quien quiera comprobar el archivo (SHA-256):")} <code>${setup.sha256}</code></p>`:"",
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
 try{await navigator.clipboard.writeText(m)}catch{prompt(_("Copia el correo:"),m);return}
 const was=b.dataset.was||=b.textContent;b.textContent=_("Copiado");b.classList.add("ok");clearTimeout(b.t);
 b.t=setTimeout(()=>{b.textContent=was;b.classList.remove("ok")},2000)});

/* falas com botão de ouvir */
const AU=new Audio();AU.preload="none";let auBtn=null;
const auIcon=on=>{if(!auBtn)return;auBtn.textContent=on?"❚❚":"▶";auBtn.setAttribute("aria-label",on?_("Pausar"):_("Escuchar"));auBtn.closest(".quote,.voice,.audio")?.classList.toggle("on",on)};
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
catalog(PW,PW_CATS,$("#pwList"),$("#pwFilters"),"card-",_("Tarjeta del pit wall"));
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
 const load=()=>get().then(draw).catch(()=>{box.innerHTML=`<p class="vmsg">${_("No se pudieron cargar las versiones ahora. Inténtalo de nuevo en unos instantes.")}</p>`});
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
  const done=()=>{a.textContent=_("Enlace copiado");a.classList.add("ok");clearTimeout(a.t);a.t=setTimeout(()=>{a.textContent=_("Copiar enlace");a.classList.remove("ok")},2000)},fail=()=>{location.href=a.href};
  navigator.clipboard?navigator.clipboard.writeText(a.href).then(done,fail):fail()})}

/* campo de visão: refaz a conta a cada tecla. Fora do limite, usa o limite e avisa; sem número, fica o último valor bom. */
if($("#fovBox")){const box=$("#fovBox"),F={pol:$("#fovPol"),dist:$("#fovDist"),ang:$("#fovAng")},ok={...FOV_EX};let wait=0;
 const say=(e,t)=>{if(e.textContent!==t)e.textContent=t};
 const run=(fix,first)=>{const n=+box.querySelector("[name=fovN]:checked").value,notes=[];
  $("#fovAngRow").hidden=n===1;
  for(const k in F){const el=F[k],v=fovNum(el.value),name=el.labels[0].textContent,lim=FOV_LIM[k];if(k==="ang"&&n===1)continue;
   if(!isNaN(v))ok[k]=fovLim(k,v);
   const bad=isNaN(v)||ok[k]!==v;el.setAttribute("aria-invalid",bad);
   if(bad)notes.push(name+": "+(isNaN(v)?_("escribe un número."):f(f(_("acepta de {n} a {n}."),lim[0]),lim[1]))+" "+f(_("La cuenta usó {n}."),fovTx(ok[k],ok[k]%1?1:0)));
   if(fix&&bad){el.value=fovTx(ok[k],ok[k]%1?1:0);el.setAttribute("aria-invalid",false)}}
  const c=fovCalc({...ok,n,fmt:$("#fovFmt").value});
  $("#fovDes").innerHTML=fovSvg(c);$("#fovRes").innerHTML=fovHtml(c);
  // Leitor de tela e avisos: só quando a pessoa para de digitar. Ao abrir a página, nada é lido.
  clearTimeout(wait);wait=setTimeout(()=>{say($("#fovMsg"),notes.join(" "));if(!first)say($("#fovSay"),_("Campo de visión vertical")+": "+fovTx(c.ver,0)+"°")},fix?0:700)};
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
  msg.textContent=none?_("No se encontró nada. Prueba con otra palabra, o con una de estas:"):""};
 const load=()=>{if(idx)return draw();wait||=fetch(`js/busca.${LANG}.json`,{cache:"no-cache"}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{idx=d;draw()}).catch(()=>{msg.textContent=_("No se pudo abrir la búsqueda ahora. Inténtalo de nuevo en unos instantes.")}).finally(()=>{wait=null})};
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
