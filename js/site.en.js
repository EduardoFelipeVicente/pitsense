/* ---------- textos: _(texto entre aspas) marca o que o installer/site-i18n.mjs traduz nas páginas en/ e es/ ---------- */
const _=s=>s,f=(s,n)=>s.replace("{n}",n),LANG=document.documentElement.lang.slice(0,2);
/* ---------- páginas: endereço de cada assunto (o gerador escreve) ---------- */
const URLS=/*URLS*/{"inicio":"en/","overlays":"en/overlays/","virtual":"en/virtual-engineer/","equipe":"en/team/","estrategia":"en/strategy/","analise":"en/analysis/","celular":"en/phone/","como":"en/how-to/","fov":"en/fov-calculator/","baixar":"en/download/","versoes":"en/news/","privacidade":"en/privacy/","termos":"en/terms/"}/*FIM*/,PART={real:"equipe",pitwall:"equipe",cards:"equipe",historico:"analise",voltas:"analise",faq:"baixar",testadores:"baixar",precos:"baixar",mais:"inicio",corrida:"inicio",experimente:"overlays"};
const at=(go,to)=>PART[go]?URLS[PART[go]]+"#"+go:URLS[go]+(to?"#"+to:"");
/* ---------- overlays (nomes e descrições do app) ---------- */
const OV_CATS=[["pos",_("Positions")],["tempo",_("Times")],["carro",_("Car")],["trafego",_("Traffic")],["pista",_("Track")],["eng",_("Engineer and driver")],["pc",_("Computer")]];
const OV=[
 ["relative","pos",_("Relative"),_("Who is near you on track, ahead and behind, regardless of race position."),[_("Gap in seconds to each car"),_("Class color in multiclass races"),_("Great for knowing who you're really fighting"),_("Mark drivers as rival, friend or caution and see the symbol next to the name")]],
 ["relativesimple","pos",_("Simple relative"),_("Just position, name and gap of the cars near you on track, in large type."),[_("Quick to read, without taking your eyes off the track"),_("Good for small screens")],1],
 ["standings","pos",_("Standings"),_("Session positions with gaps, times and stops, overall or by class."),[_("Gap to the leader and interval"),_("Last and best lap, number of stops"),_("Overall or just your class"),_("Mark drivers as rival, friend or caution and see the symbol next to the name")]],
 ["standingssimple","pos",_("Simple standings"),_("Just position, name and gap: the leaders and the cars around you in the race."),[_("The leaders and the cars around you"),_("Large type")],1],
 ["trackbar","pos",_("Track strip"),_("All cars on a strip by lap position, in class color, with you and your direct rivals marked."),[_("See the whole grid at once"),_("Direct rivals highlighted"),_("Cars in the pits marked")]],
 ["delta","tempo",_("Delta"),_("Difference to your best lap, with bar and times."),[_("Live green or red bar"),_("It can compare with the best lap, the last lap, a reference lap or a friend's lap"),_("The color can show whether you are gaining or losing right now")]],
 ["sectors","tempo",_("Sectors"),_("Your sectors against the car ahead, the car behind and the session best: where you gain and lose time."),[_("Comparison with direct rivals"),_("Session best sector")]],
 ["minisectors","tempo",_("Mini sectors"),_("The lap in 24 colored pieces (purple, green, yellow) and how much you gained or lost in the last corner against your best lap."),[_("24 pieces per lap"),_("Last corner result right away"),_("Also painted on the track map")]],
 ["laps","tempo",_("Laps"),_("Your last laps with time, difference to the best and fuel used."),[_("Lap-by-lap consistency"),_("Fuel used on each lap")]],
 ["session","tempo",_("Session"),_("Session type, time or laps left, lap, position, time of day and stint."),[_("All the session info in one block"),_("Time of day on track")]],
 ["simpledash","carro",_("Simple dashboard"),_("Gear inside an RPM ring, shift lights, speed, position and three info blocks of your choice."),[_("RPM ring around the gear"),_("Three blocks you choose")],1],
 ["dashboard","carro",_("Advanced dash"),_("Shift lights, gear, aids, fuel, times, car warnings and tyres in a single panel."),[_("Full race dashboard"),_("Car warnings front and center")]],
 ["inputs","carro",_("Inputs"),_("Pedals, a graph of the last seconds, wheel, gear and RPM, in blocks you arrange."),[_("Throttle, brake and clutch"),_("Graph of the last seconds"),_("Blocks you can rearrange")]],
 ["gforce","carro",_("G circle"),_("G force under braking, cornering and acceleration, with trail, peak and the tyres that slip."),[_("Trail of the last seconds"),_("Peak in each direction")]],
 ["brakegrip","carro",_("Brakes and traction"),_("The 4 wheels with brake pressure, red when locking and yellow when spinning, with ABS, TC and the lap count."),[_("Locking wheel in red"),_("Spinning wheel in yellow"),_("How many times per lap")]],
 ["balance","carro",_("Car balance"),_("Live understeer/oversteer meter, lap average and balance in each corner."),[_("Live meter"),_("Per-corner table for your setup")]],
 ["tyres","carro",_("Tyres and brakes"),_("The car widget: pressure, tyre and brake temperatures and pad and disc wear on all four wheels."),[_("Tyre and brake temperature, with the range you choose"),_("Current and suggested cold pressure"),_("Wear in % and per hour")]],
 ["tyressimple","carro",_("Simple tyres and brakes"),_("Four wheels with tyre and brake temperature: blue cold, green on target, red hot."),[_("Just colors: cold, on target, hot")],1],
 ["damage","carro",_("Damage"),_("A drawing of the car with the damaged parts in color and how long the repair takes at the stop."),[_("Bodywork and suspension, wheel by wheel"),_("Seconds of repair")]],
 ["fuel","carro",_("Fuel"),_("Average consumption, what's left and how much to refuel."),[_("Laps left in the tank"),_("How much to add at the next stop")]],
 ["fuelsimple","carro",_("Simple fuel"),_("Litres in the tank, laps left in it and how much you need to finish the race."),[_("Three big numbers")],1],
 ["pitassist","carro",_("Pit assistant"),_("In the pit lane: limiter, speed, what's set in the MFD, mandatory stop, window and where you rejoin."),[_("Limiter warning"),_("What's set in the MFD"),_("Where you rejoin")]],
 ["radar","trafego",_("Radar"),_("Cars around yours seen from above in their class color, with the side lit when someone is alongside and a warning for fast cars coming from behind."),[_("Top view, with car numbers"),_("Arrow for cars closing fast")]],
 ["blindspot","trafego",_("Blind spot"),_("Two side bars that light up when a car is alongside you."),[_("Discreet, at the screen edges"),_("Spread apart on triple screens")]],
 ["overtake","trafego",_("Overtake"),_("Warns when someone closes fast from behind, a faster-class car approaches or you are about to be lapped."),[_("A heads-up before you get caught out")]],
 ["traffic","trafego",_("Traffic warning"),_("Warns about other-class cars coming from behind and other-class cars you are about to catch, with the time until it happens."),[_("Made for multiclass races"),_("Time until you meet")]],
 ["rejoin","trafego",_("Clear to rejoin?"),_("After you spin or go off: wait, nearly or clear, based on how soon the next cars arrive. It only shows at that moment."),[_("How many cars are coming and in how many seconds"),_("The engineer says it too"),_("The decision is yours: it cannot see grass, gravel or walls")]],
 ["qualygap","trafego",_("Qualifying gap"),_("On the qualifying out lap: hold back, let a car by or start your lap, with who is close and the time left."),[_("You and the nearby cars on one strip"),_("How many laps you can still start"),_("Disappears when the fast lap starts")]],
 ["flags","pista",_("Flags"),_("Current flag highlighted, with what it asks of you, and the sectors under yellow."),[_("What the flag asks of you"),_("Sectors under yellow")]],
 ["weather","pista",_("Weather"),_("Rain now and forecast for 10 and 30 minutes, temperatures, grip and wind."),[_("Forecast for 10 and 30 minutes"),_("Air, track and grip")]],
 ["map","pista",_("Track map"),_("Track outline with every car's position. The outline appears after your first lap."),[_("Can follow your car with zoom"),_("Mini sectors painted on the outline")]],
 ["events","pista",_("Event feed"),_("Session accidents, penalties and fastest laps, newest on top, with class and nearby-car filters."),[_("Filter by class"),_("Only the cars near you")]],
 ["radio","eng",_("Engineer radio"),_("Messages your engineer sends from the pit wall, also spoken with a radio voice."),[_("Text of what the engineer said"),_("Messages from the real engineer")]],
 ["goals","eng",_("Goals"),_("The goals you chose in practice and how far you have to go in each one. With none chosen, it does not show."),[_("Up to three goals"),_("A progress bar for each one")]],
 ["connect","eng",_("Connection request"),_("Who wants to receive your data right now, and how to answer without leaving the game: from the wheel, or by voice. Only appears when someone asks."),[_("The name of the PC asking"),_("No answer, nobody joins")]],
 ["commands","eng",_("Commands"),_("What PitSense is doing in the game: the command, who asked for it and whether it worked. Disappears by itself after the last command."),[_("Done, sent or failed, with the reason"),_("Recording time, to find the moment later")]],
 ["heartrate","eng",_("Heart rate"),_("Your heart rate from the watch (PitSense Watch), with average, min, max and a chart of the last minutes."),[_("Chart of the last minutes"),_("Average, min and max")]],
 ["pcsimple","pc",_("Simple PC"),_("The basics of your computer in a small strip: FPS, graphics card, processor and memory."),[_("In a line or in a column"),_("Turns yellow or red near the limit")],1],
 ["pcfull","pc",_("Full PC"),_("Each reading of your computer with a chart and the current, minimum, average and maximum numbers. You choose which ones appear."),[_("Up to 13 readings, each with its own chart"),_("Temperature, power, usage and memory"),_("FPS and processor temperature use an optional sensor")]],
];

/* ---------- cards do pit wall ---------- */
const PW_CATS=[["corrida",_("Race")],["carro",_("Car and driving")],["estr",_("Strategy")],["equipe",_("Team and history")]];
const PW=[
 ["standings","corrida",_("Standings"),_("Positions with class, car, laps, gap to the leader, interval, last and best lap, stops and tyres.")],
 ["relative","corrida",_("Relative"),_("Cars just ahead and behind on track, with the gap in seconds.")],
 ["timing","corrida",_("Current lap"),_("Current, predicted, last and best lap, sector, history record, delta and best sectors.")],
 ["sessionbox","corrida",_("Session"),_("Position, lap, time left, gaps, penalty, mandatory stop, stint and pit window.")],
 ["clockbig","corrida",_("Clock"),_("Time left, time of day on track and lap, in big numbers.")],
 ["lane","corrida",_("Track strip"),_("All cars on a strip by lap position, with the cars in the pits.")],
 ["map","corrida",_("Live map"),_("Track map with the cars' positions.")],
 ["battle","corrida",_("Battle"),_("Car ahead and behind: gap, how much it changes per lap and how many laps until you catch up.")],
 ["compare","corrida",_("Compare drivers"),_("Pick cars and compare last lap, best lap, sectors, gap on track and trend.")],
 ["pace","corrida",_("Rivals' pace"),_("Average of the last laps of the rivals near you.")],
 ["gaps","corrida",_("Gaps lap by lap"),_("Chart of the gap to the car ahead and the car behind.")],
 ["traffic","corrida",_("Multiclass traffic"),_("Who's coming from behind, who you're about to catch, cars within ±5 s and cars in the pits.")],
 ["feed","corrida",_("Event feed"),_("Accidents, penalties, fastest laps, green flag and end of session.")],
 ["records","corrida",_("Records"),_("Best lap, ideal lap, average of the best 5, best sectors and recorded laps.")],
 ["tyres","carro",_("Tyres and brakes"),_("Temperature, pressure and wear of the 4 tyres and brakes.")],
 ["brakes","carro",_("Brakes and traction"),_("Pressure per wheel, lock-ups, wheelspin, braking peak and duration, ABS and TC.")],
 ["balance","carro",_("Balance by corner"),_("Live meter, lap average, previous lap and per-corner table.")],
 ["drive","carro",_("Driving"),_("Pedals, steering and lap speed in a chart.")],
 ["systems","carro",_("Electronics"),_("TC, ABS, engine map and electronics.")],
 ["damage","carro",_("Damage"),_("Bodywork and suspension damage.")],
 ["delta","carro",_("Live delta"),_("Live gap to the best lap and the 3 colored sectors.")],
 ["laps","carro",_("Session laps"),_("Lap times of the session.")],
 ["consist","carro",_("Consistency"),_("Deviation, gap between best and worst, best run of 5 and a lap chart.")],
 ["heart","carro",_("Heart rate"),_("Driver heart rate from the watch, with average, min, max and a 15-minute chart.")],
 ["pc","carro",_("Driver's PC"),_("FPS, graphics card, processor and memory of the driver's computer, with FPS and temperature charts.")],
 ["pcalert","carro",_("PC alert"),_("Green while the driver's computer is fine. Red, with the value, when it goes over the limit.")],
 ["pcwatch","carro",_("PC alerts"),_("How close each reading of the driver's computer is to its limit, and what already went over this session.")],
 ["fuel","estr",_("Fuel"),_("Average, laps left, range, fuel needed to the finish, how much to add and the saving needed to skip a stop.")],
 ["plan","estr",_("Pit stop plan"),_("Fuel, tyres and pressures for the next stop.")],
 ["timeline","estr",_("Timeline to the finish"),_("Pit window, fuel and end of stint all the way to the finish.")],
 ["tyreplan","estr",_("Wear estimate"),_("Tyre wear estimate to the finish.")],
 ["rejoin","estr",_("If I pit now"),_("The position you rejoin in if you pit now.")],
 ["pits","estr",_("Pit activity"),_("Who's in the pits now, where you rejoin and the stop history.")],
 ["stint","estr",_("Stint & driver"),_("Laps in the stint, average pace, stint best, consistency, driver time and stops.")],
 ["swap","estr",_("Driver swap"),_("When to swap, fuel, tyres, repairs, track, rivals and the checklist for the stop.")],
 ["stints","estr",_("Plan and drivers"),_("Next stop, requests and the plan table by stint.")],
 ["stops","estr",_("Compare stops"),_("For each possible lap: where you rejoin, car ahead and behind, traffic and how much to add.")],
 ["radio","equipe",_("Radio"),_("Buttons and free messages to talk to the driver, with their replies in the same list.")],
 ["pitplan","equipe",_("Pit plan"),_("Sends fuel and tyres for the next stop. The driver accepts or refuses with a button.")],
 ["englog","equipe",_("Engineer log"),_("Everything the engineer said on the radio, with the time.")],
 ["racelog","equipe",_("Race history"),_("Stops, contacts, penalties, positions and flags of your race, lap by lap.")],
 ["flags","equipe",_("Flags & incidents"),_("Current flag, penalty, lap valid, invalid laps and history.")],
 ["weather","equipe",_("Weather"),_("Air, track, grip, rain now, in 10 and 30 minutes, wind and conditions.")],
];

/* ---------- o que o engenheiro virtual fala: [ícone, assunto, explicação, áudio, fala] ---------- */
const SAYS=[
 ["⛽",_("Fuel and stops"),_("Consumption, laps left, how much to add and what to do at each stop."),"combustivel",_("Only 2 laps of fuel left. Pit before that.")],
 ["🛞",_("Tyres and brakes"),_("Wear, temperature, cold tyres, pressures off target and brakes too hot or too cold."),"pneus",_("Hot pressures are 0.6 psi high. Take that off the cold pressure at the stop.")],
 ["🏁",_("Rivals and gaps"),_("Who you're catching, who's catching you, pace and a rival pitting."),"rivais",_("You'll catch the 44 in 5 laps. Gaining 3 tenths a lap.")],
 ["🚩",_("Flags, penalties and damage"),_("Penalty with the reason, forgotten limiter, stopped car ahead and the cost of the damage."),"bandeiras",_("Stopped car ahead, about 300 meters. Careful.")],
 ["🌧️",_("Weather"),_("Rain coming, track drying and when to switch to wets or slicks."),"clima",_("Rain is coming in 10 minutes, check the compound.")],
 ["🏆",_("Finish and endurance"),_("A warning before the end of the stint and a spoken summary at the end of the race."),"fim",_("Race over: P3. Started P8, gained 5 positions. Clean race, no contact. Best lap 1 minute 48.4. Great race, congratulations.")],
];
const FALA={spotter:_("Left! Left clear."),dica:_("Tip: in Lesmo 1 you lose 0.24 on average to your best there. You brake 12 metres earlier than your reference. That may be why.")};

/* ---------- exemplo: uma corrida com o PitSense. As falas (aqui e no resto do site) são as frases do app, com números de exemplo;
   os áudios em audio/ foram feitos com as mesmas vozes e o mesmo efeito de rádio ---------- */
const STORY=[
 [_("Before the race"),_("Everything ready on one screen"),_("In PREPARE › STRATEGY, pick the type of race. PitSense checks the game, the overlays, the engineer and the plan, and shows only what is missing."),"passo-preparar"],
 [_("On the grid"),_("The briefing"),_("Duration, stops, litres and who to watch: on screen, on the phone or spoken by itself before the start."),"virtual-briefing",["briefing",_("Race of 60 minutes, about 33 laps. 1 stop. Start with 63 litres. Watch car 44: starts behind you and was 2 tenths faster.")],"virtual"],
 [_("Lap 1"),_("Someone beside you"),_("At the start there is no time to look in the mirror. The spotter speaks at once, and Radar and Blind spot show the same car."),"virtual-spotter",["spotter",_("Left! Left clear.")],"virtual"],
 [_("Lap 13"),_("Chasing the car ahead"),_("The overlays show the gap. The engineer does the math: how much you gain per lap and when you catch up."),"inicio-abertura",["rivais",_("You'll catch the 44 in 5 laps. Gaining 3 tenths a lap.")],"overlays"],
 [_("Lap 17"),_("The pit stop"),_("The team's engineer sends the plan, you accept it with a wheel button and PitSense sets the MFD, ACC's pit stop screen."),"real-plano",["boxpronto",_("Pit stop ready: 48 litres.")],"real"],
 [_("Checkered flag"),_("The result"),_("The summary is spoken on the radio, and the race card is ready to save, copy or send to Discord."),"mais-cartao",["fim",_("Race over: P3. Started P8, gained 5 positions. Clean race, no contact. Best lap 1 minute 48.4. Great race, congratulations.")]],
 [_("Afterwards"),_("Where the time went"),_("The report points to the corner, how much it costs per lap and what to practise, with a goal in numbers."),"analise-relatorio",null,"analise"],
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
const sayHtml=(id,text)=>`<div class="quote"><button class="play" type="button" data-voz="${LANG}-${id}" aria-label="${_("Listen")}">▶</button><span>“${text}”</span></div>`;
const NAMES={overlays:_("Overlays"),virtual:_("Virtual engineer"),real:_("Real engineer"),analise:_("Analysis")};
const PIL=[["overlays",_("Overlays"),f(_("{n} windows on top of the game, each one explained."),OV.length)],["virtual",_("Virtual engineer"),_("Voice radio, spotter and practice tips.")],["real",_("Real engineer"),_("Voice, messages and pit plan, even from far away.")],["pitwall",_("Pit wall"),f(_("{n} cards for the team, even on a TV."),PW.length)],["estrategia",_("Strategy"),_("Fuel, tyres and endurance, live.")],["historico",_("History"),_("Every race recorded, lap by lap.")],["analise",_("Analysis"),_("Corner by corner, with a report.")],["celular",_("Phone and watch"),_("Pit stops from your phone, and heart rate.")]];
const VOICES=[["cadu",_("Portuguese")],["alex",_("Portuguese")],["dora",_("Portuguese")],["dave",_("Spanish")],["lucas",_("English and Spanish")],["sofia",_("English and Spanish")],["claude",_("Spanish")],["emma",_("English")],["marco",_("English")],["john",_("English")],["norman",_("English")],["bryce",_("English")]];
const listHtml=(list,prefix)=>list.map(o=>`<div class="item" id="${prefix==="card-"?"card":"ov"}-${o[0]}" tabindex="0" role="button" data-id="${o[0]}" data-c="${o[1]}">${shotHtml(prefix+o[0],o[2],"fit",SZ.thumb)}<div class="tx"><h4>${o[2]}${o[5]?' <span class="badge o">'+_("simple")+'</span>':""}</h4><p>${o[3]}</p></div></div>`).join("")+`<div class="idea" hidden><b>${_("Missing one?")}</b><span>${_("Send your idea from the app, in Feedback. The answer arrives there.")}</span></div>`;
const filHtml=(list,cats,all)=>[["all",all],...cats].map(c=>`<button type="button" data-c="${c[0]}" aria-pressed="${c[0]==="all"}"${c[0]==="all"?' class="on"':""}>${c[1]}<span>${c[0]==="all"?list.length:list.filter(o=>o[1]===c[0]).length}</span></button>`).join("");
const ovName=id=>OV.find(o=>o[0]===id)[2];
/* novidades: usado também na página aberta, para mostrar todas */
const verDate=s=>{if(!s)return"";const [y,m,d]=s.split("-").map(Number);return new Intl.DateTimeFormat(document.documentElement.lang,{day:"numeric",month:"short",year:"numeric"}).format(new Date(y,m-1,d))};
// kind: "pc" ou "cel". Cada versão tem o próprio endereço: novidades/#v0.29.0 no PC e novidades/#cel-v0.8.9 no celular.
const verId=(v,kind)=>(kind==="cel"?"cel-v":"v")+v;
const verHtml=(list,kind)=>list.map((x,i)=>`<div class="ver" id="${verId(x.v,kind)}"><div class="vh"><b>${esc(x.v)}</b><span class="d">${verDate(x.d)}</span>${i?"":`<span class="badge o">${_("newest")}</span>`}<a class="vlink" href="${at("versoes")}#${verId(x.v,kind)}" aria-live="polite">${_("Copy link")}</a></div><ul class="pts">${x.n.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`).join("");
const verMore=n=>f(_("Show all {n} versions"),n);
const KINDS={ov:_("Overlay"),pw:_("Pit wall card"),say:_("Engineer message"),story:_("Race example"),voice:_("Engineer voice"),faq:_("Question")};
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
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${three?_("Seen from above: three screens around your eyes"):_("Seen from above: one screen in front of your eyes")}"><path d="${pts.map(q=>`M${p(0,0)}L${p(...q)}`).join("")}" fill="none" stroke="#3DC2FF" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M${pts.map(q=>p(...q)).join("L")}" fill="none" stroke="#FF6A1A" stroke-width="7" stroke-linejoin="round"/><circle cx="${eye[0]}" cy="${eye[1]}" r="9" fill="#F2F4F7"/></svg>`;
}
function fovHtml(c){
  const three=c.n===3,row=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;
  return `<p class="cap">${_("Vertical field of view")}</p><p class="big">${fovTx(c.ver,0)}°</p><p>${three?_("This is the FOV to type into ACC without triple screen mode. With that mode on, ACC works it out: enter the width and angle below there."):_("This is the FOV to type into ACC.")}</p>`
   +(c.ver<10||c.ver>90?`<p>${_("According to community guides, the game setting goes from 10° to 90°. Use the closest value it allows.")}</p>`:"")
   +`<dl>${row(_("Exact result"),fovTx(c.ver)+"°")}${row(three?_("Horizontal, middle screen only"):_("Horizontal"),fovTx(c.hor)+"°")}${three?row(_("Horizontal, all three screens"),fovTx(c.tot)+"°")+row(_("Width of each screen"),fovTx(c.w*10,0)+" mm")+row(_("Side angle"),fovTx(c.ang,c.ang%1?1:0)+"°"):""}</dl>`;
}
const OUT=(ver,setup)=>({
 fovDes:fovSvg(fovCalc(FOV_EX)),fovRes:fovHtml(fovCalc(FOV_EX)),
 facts:[[OV.length,_("overlays")],[PW.length,_("pit wall cards")],["18",_("voices")],["3",_("languages")]].map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join(""),
 pillars:PIL.map(p=>`<a class="card link" href="${at(p[0])}">${shotHtml("inicio-"+p[0],p[1],"fit",SZ.thumb)}<h3>${p[1]}</h3><p>${p[2]}</p><span class="go">${_("See →")}</span></a>`).join(""),
 story:STORY.map((s,i)=>`<div class="st${i?"":" on"}" id="momento-${i+1}"><button type="button" aria-expanded="${!i}"><span>${s[0]}</span><b>${s[1]}</b></button><div class="pn"><p>${s[2]}</p>${s[4]?sayHtml(...s[4]):""}${s[5]?`<a class="go" href="${at(s[5])}">${f(_("See in {n} →"),NAMES[s[5]])}</a>`:""}${shotHtml(s[3],s[1])}</div></div>`).join(""),
 saysList:SAYS.map(s=>`<div class="card" id="fala-${s[3]}"><h3><span class="ico">${s[0]}</span>${s[1]}</h3><p>${s[2]}</p>${sayHtml(s[3],s[4])}</div>`).join(""),
 voices:VOICES.map(v=>`<div class="voice"><button class="play" type="button" data-voz="voz-${v[0]}" aria-label="${_("Listen")}">▶</button><div><b>${v[0][0].toUpperCase()+v[0].slice(1)}</b><span>${v[1]}</span></div></div>`).join(""),
 ovFilters:filHtml(OV,OV_CATS,_("All")),ovList:listHtml(OV,"overlay-"),pwFilters:filHtml(PW,PW_CATS,_("All cards")),pwList:listHtml(PW,"card-"),
 stage:LAB.map(l=>`<img class="ov" data-ov="${l[0]}" alt="${ovName(l[0])}" title="${ovName(l[0])}" tabindex="0" draggable="false" loading="lazy" style="left:${l[1]}%;top:${l[2]}%;width:${l[3]}%"${l[4]?"":" hidden"} ${attrs("overlay-"+l[0],"30vw")}>`).join(""),
 labChips:LAB.map(l=>`<button type="button" data-ov="${l[0]}" aria-pressed="${!!l[4]}">${ovName(l[0])}</button>`).join("")+`<button type="button" class="back">${_("Back to the start")}</button>`,
 verFacts:(all=>[[ver.pc.length,_("Windows versions")],[ver.cel.length,_("phone app versions")],[verDate(all[all.length-1]),_("latest version")],[verDate(all[0]),_("first version")]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join(""))([...ver.pc,...ver.cel].map(x=>x.d).filter(Boolean).sort()),
 verKinds:`<button type="button" data-k="pc" class="on" aria-pressed="true">${_("PitSense for Windows")}<span>${ver.pc.length}</span></button><button type="button" data-k="cel" aria-pressed="false">${_("Phone app")}<span>${ver.cel.length}</span></button>`,
 verList:verHtml(ver.pc.slice(0,10),"pc"),
 "#INSTALADOR":setup?f(_("Version {n}"),setup.v)+" · "+verDate(setup.d)+" · "+f(_("about {n} MB"),Math.round(setup.size/1e6))+". "+_("Once installed, PitSense updates itself."):_("Always the latest version. Once installed, PitSense updates itself."),
 "#SHA":setup?.sha256?`<p class="sha">${_("If you want to check the file (SHA-256):")} <code>${setup.sha256}</code></p>`:"",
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
 try{await navigator.clipboard.writeText(m)}catch{prompt(_("Copy the email:"),m);return}
 const was=b.dataset.was||=b.textContent;b.textContent=_("Copied");b.classList.add("ok");clearTimeout(b.t);
 b.t=setTimeout(()=>{b.textContent=was;b.classList.remove("ok")},2000)});

/* falas com botão de ouvir */
const AU=new Audio();AU.preload="none";let auBtn=null;
const auIcon=on=>{if(!auBtn)return;auBtn.textContent=on?"❚❚":"▶";auBtn.setAttribute("aria-label",on?_("Pause"):_("Listen"));auBtn.closest(".quote,.voice,.audio")?.classList.toggle("on",on)};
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
catalog(PW,PW_CATS,$("#pwList"),$("#pwFilters"),"card-",_("Pit wall card"));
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
 const load=()=>get().then(draw).catch(()=>{box.innerHTML=`<p class="vmsg">${_("Couldn't load the versions right now. Try again in a moment.")}</p>`});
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
  const done=()=>{a.textContent=_("Link copied");a.classList.add("ok");clearTimeout(a.t);a.t=setTimeout(()=>{a.textContent=_("Copy link");a.classList.remove("ok")},2000)},fail=()=>{location.href=a.href};
  navigator.clipboard?navigator.clipboard.writeText(a.href).then(done,fail):fail()})}

/* campo de visão: refaz a conta a cada tecla. Fora do limite, usa o limite e avisa; sem número, fica o último valor bom. */
if($("#fovBox")){const box=$("#fovBox"),F={pol:$("#fovPol"),dist:$("#fovDist"),ang:$("#fovAng")},ok={...FOV_EX};let wait=0;
 const say=(e,t)=>{if(e.textContent!==t)e.textContent=t};
 const run=(fix,first)=>{const n=+box.querySelector("[name=fovN]:checked").value,notes=[];
  $("#fovAngRow").hidden=n===1;
  for(const k in F){const el=F[k],v=fovNum(el.value),name=el.labels[0].textContent,lim=FOV_LIM[k];if(k==="ang"&&n===1)continue;
   if(!isNaN(v))ok[k]=fovLim(k,v);
   const bad=isNaN(v)||ok[k]!==v;el.setAttribute("aria-invalid",bad);
   if(bad)notes.push(name+": "+(isNaN(v)?_("type a number."):f(f(_("accepts {n} to {n}."),lim[0]),lim[1]))+" "+f(_("The result used {n}."),fovTx(ok[k],ok[k]%1?1:0)));
   if(fix&&bad){el.value=fovTx(ok[k],ok[k]%1?1:0);el.setAttribute("aria-invalid",false)}}
  const c=fovCalc({...ok,n,fmt:$("#fovFmt").value});
  $("#fovDes").innerHTML=fovSvg(c);$("#fovRes").innerHTML=fovHtml(c);
  // Leitor de tela e avisos: só quando a pessoa para de digitar. Ao abrir a página, nada é lido.
  clearTimeout(wait);wait=setTimeout(()=>{say($("#fovMsg"),notes.join(" "));if(!first)say($("#fovSay"),_("Vertical field of view")+": "+fovTx(c.ver,0)+"°")},fix?0:700)};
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
  msg.textContent=none?_("Nothing found. Try another word, or one of these:"):""};
 const load=()=>{if(idx)return draw();wait||=fetch(`js/busca.${LANG}.json`,{cache:"no-cache"}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{idx=d;draw()}).catch(()=>{msg.textContent=_("The search could not be opened right now. Try again in a moment.")}).finally(()=>{wait=null})};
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
