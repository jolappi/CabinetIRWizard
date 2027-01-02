const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const state={ctx:null,stream:null,source:null,noise:null,noiseUrl:null,analyser:null,raf:0,ends:0,sum:null,frames:0,mix:[],ir:null,wav:null,clipHold:0,clipNotified:false,clipDetected:false,preflightRaf:0,preflightEnds:0,preflightAdequate:false,preflightClipped:false};
const I18N={
fi:{ready:'Valmis',proto:'PROTOTYYPPI 01',signal:'SIGNAALI',noiseFile:'Lataa pinknoise.wav',octave:'oktaavia',spectrum:'Mitattu taajuusvaste',impulse:'Impulssivaste',steps:'Työvaiheet',hero:'Mittaa kaiuttimen luonne.<br><em>Jätä huone pois.</em>',lede:'Toista pink noise Bluetoothin kautta, liikuta puhelinta hitaasti kartion yli ja vie tulos minimum-phase IR:nä.',setup:'Aseta',measure:'Mittaa',export:'Vie IR',iphone:'IPHONE-OHJE',twoDevices:'Käytä kahta laitetta',iosWhy:'iOS katkaisee Bluetooth-äänen, kun Safari avaa mikrofonin.',iosSteps:'<li><strong>Läppäri tai toinen puhelin:</strong> yhdistä GP-5 Audioon ja paina Toista pink noisea.</li><li><strong>iPhone:</strong> avaa sama sovellus, valmistele mittaus ja mittaa kaiutin.</li><li>Pidä kohina käynnissä koko mittauksen ajan ja pysäytä se lopuksi toistolaitteesta.</li>',settings:'Mittausasetukset',duration:'Mittausaika',band:'Taajuusalue',smoothing:'Tasoitus',bass:'Bassokompensaatio',off:'Pois',light:'Kevyt +1 dB',normal:'Normaali +2 dB',strong:'Vahva +3 dB',irLength:'IR-pituus',level:'Taso',safety:'Turvallisuus ja signaaliketju',safetyText:'Aloita pienellä äänenvoimakkuudella. Bluetooth-lähtö → neutraali pääteaste → kaiutinkaappi. Pidä puhelin 2–5 cm päässä kartiosta. Efektiketjun ohitus on tässä hyödyksi.',playNoise:'Toista pink noisea',stopNoise:'Pysäytä kohina',prepare:'Valmistele mittaus',toBlend:'Muokkaa tai sekoita valmiita IR:iä',waiting:'Odottamassa',micLevel:'Mikrofonitaso',move:'<strong>Liikuta hitaasti.</strong> Kuljeta puhelinta pölykupin keskeltä kartion reunalle ja takaisin.',start:'Aloita mittaus',externalNoise:'Kohina toiselta laitteelta',stop:'Lopeta ja käsittele',ir_normalize:'IR VALMIS · TASO NORMALISOITU',ir_maximize:'IR VALMIS · TASO MAKSIMOITU',ir_raw:'IR VALMIS · ALKUPERÄINEN TASO',exportLevel:'Taso tallennettaessa',level_normalize:'Normalisoi äänenvoimakkuus',level_maximize:'Maksimoi (0 dBFS)',level_raw:'Alkuperäinen taso',length:'Pituus',time:'Kesto',format:'Formaatti',resonance:'Resonanssi',filename:'Tiedoston nimi',savedAs:'Tallentuu nimellä',loadIr:'Avaa oma IR muokattavaksi',mixIr:'Lisää IR:iä sekoitukseen',mixShare:'IR:ien osuudet',mixRemove:'Poista sekoituksesta',mixLevel:'IR:ien tasot ennen sekoitusta',mixLevel_equal:'Tasaa kaikki yhtä koviksi',mixLevel_raw:'Sellaisenaan',loadFailed:'Tiedostoa ei voitu avata. Valitse enintään 5 sekunnin mittainen IR (WAV).',download:'Lataa IR-tiedosto',again:'Tee uusi mittaus',restart:'Aloita alusta',local:'Kaikki ääni käsitellään tässä laitteessa.',noServer:'Ei tallennusta palvelimelle.',version:'Versio 0.9.0',micOk:'Mikrofoni OK',micError:'Mikrofonin käyttö ei onnistunut. Tarkista selaimen lupa.',noisePlaying:'Kohina soi',noiseToast:'Pink noise soi ilman mikrofonia. Jätä tämä laite toistamaan mittauksen ajaksi.',playBlocked:'Kohinan toisto estettiin. Paina painiketta uudelleen.',measuring:'Mitataan…',irReady:'IR valmis'},
en:{ready:'Ready',proto:'PROTOTYPE 01',signal:'SIGNAL',noiseFile:'Download pinknoise.wav',octave:'octave',spectrum:'Measured frequency response',impulse:'Impulse response',steps:'Steps',hero:'Capture the speaker character.<br><em>Leave the room behind.</em>',lede:'Play pink noise over Bluetooth, move the phone slowly across the cone, and export a minimum-phase IR.',setup:'Set up',measure:'Measure',export:'Export IR',iphone:'IPHONE GUIDE',twoDevices:'Use two devices',iosWhy:'iOS disconnects Bluetooth audio when Safari opens the microphone.',iosSteps:'<li><strong>Laptop or second phone:</strong> connect to GP-5 Audio and press Play pink noise.</li><li><strong>iPhone:</strong> open this app, prepare the measurement, and measure the speaker.</li><li>Keep the noise playing throughout the measurement and stop it on the playback device when finished.</li>',settings:'Measurement settings',duration:'Measurement time',band:'Frequency range',smoothing:'Smoothing',bass:'Bass compensation',off:'Off',light:'Light +1 dB',normal:'Normal +2 dB',strong:'Strong +3 dB',irLength:'IR length',level:'Level',safety:'Safety and signal chain',safetyText:'Start at a low volume. Bluetooth output → neutral power amp → speaker cabinet. Hold the phone 2–5 cm from the cone. Bypassing the effects chain is useful here.',playNoise:'Play pink noise',stopNoise:'Stop noise',prepare:'Prepare measurement',toBlend:'Modify or blend existing IRs',waiting:'Waiting',micLevel:'Microphone level',move:'<strong>Move slowly.</strong> Sweep the phone from the dust cap toward the cone edge and back.',start:'Start measurement',externalNoise:'Noise from another device',stop:'Stop and process',ir_normalize:'IR READY · LEVEL NORMALIZED',ir_maximize:'IR READY · LEVEL MAXIMIZED',ir_raw:'IR READY · ORIGINAL LEVEL',exportLevel:'Level when saving',level_normalize:'Normalize loudness',level_maximize:'Maximize (0 dBFS)',level_raw:'Original level',length:'Length',time:'Duration',format:'Format',resonance:'Resonance',filename:'File name',savedAs:'Saves as',loadIr:'Open your own IR to modify',mixIr:'Add IRs to the blend',mixShare:'IR shares',mixRemove:'Remove from the blend',mixLevel:'IR levels before blending',mixLevel_equal:'Level all equally',mixLevel_raw:'As is',loadFailed:'Could not open the file. Choose an IR of at most 5 seconds (WAV).',download:'Download IR file',again:'New measurement',restart:'Start over',local:'All audio is processed on this device.',noServer:'Nothing is uploaded to a server.',version:'Version 0.9.0',micOk:'Microphone OK',micError:'Microphone access failed. Check the browser permission.',noisePlaying:'Noise playing',noiseToast:'Pink noise is playing without the microphone. Leave this device playing during measurement.',playBlocked:'Noise playback was blocked. Press the button again.',measuring:'Measuring…',irReady:'IR ready'}};
const CLIP_TEXT={fi:{warning:'Mikrofoni yliohjautuu. Pienennä kohinan äänenvoimakkuutta tai siirrä puhelinta kauemmas kaiuttimesta.',toast:'Mikrofoni särkee — pienennä toistolaitteen äänenvoimakkuutta.',result:'Mittaus yliohjautui. Tee uusi mittaus pienemmällä äänenvoimakkuudella tai kauempana kaiuttimesta.'},en:{warning:'The microphone is clipping. Lower the noise playback volume or move the phone farther from the speaker.',toast:'Microphone clipping — lower the playback device volume.',result:'The measurement clipped. Repeat it at a lower playback volume or farther from the speaker.'}};
const LEVEL_CHECK_TEXT={fi:{button:'Tarkista taso 5 s (valinnainen)',checking:'Kuunnellaan…',good:'Taso hyvä — voit aloittaa mittauksen.',quiet:'Signaali on liian hiljainen. Nosta kohinan tasoa tai siirrä puhelinta lähemmäs.',danger:'Mikrofoni yliohjautuu. Pienennä kohinan tasoa tai siirrä puhelinta kauemmas.'},en:{button:'Check level for 5 s (optional)',checking:'Listening…',good:'Level is good — you can start the measurement.',quiet:'The signal is too quiet. Raise the noise level or move the phone closer.',danger:'The microphone is clipping. Lower the noise level or move the phone farther away.'}};
const BAND_TEXT={fi:{experimental:'20–16 000 Hz · kokeellinen',bass:'30–16 000 Hz · bassokaappi',warning:'20 Hz on kokeellinen. Käytä pientä äänenvoimakkuutta; puhelimen mikrofoni voi olla epätarkka näin alhaalla.'},en:{experimental:'20–16,000 Hz · experimental',bass:'30–16,000 Hz · bass cabinet',warning:'20 Hz is experimental. Use a low playback level; the phone microphone may be inaccurate this low.'}};
const GUIDE_TEXT={fi:{eyebrow:'IPHONE / IPAD',title:'Käytä tarvittaessa kahta laitetta',why:'iPhone ja iPad voivat siirtää äänen pois Bluetoothista, kun Safari avaa mikrofonin.',steps:'<li><strong>Yksi laite:</strong> jos kohina ja mikrofoni toimivat yhtä aikaa, tee koko mittaus samalla läppärillä, puhelimella tai tabletilla.</li><li><strong>iPhone/iPad-poikkeus:</strong> jos Bluetooth katkeaa, toista kohina millä tahansa toisella laitteella, esimerkiksi <a href="#" class="noise-download">pinknoise.wav</a> DAW:sta, ja mittaa iPhonella tai iPadilla. Valitse ennen mittausta <strong>Kohina toiselta laitteelta</strong>.</li><li>Ratkaisevaa on vain, että kohina kuuluu kaiuttimesta ja mittaava laite saa mikrofonisignaalin.</li>'},en:{eyebrow:'IPHONE / IPAD',title:'Use two devices only when needed',why:'iPhone and iPad may route audio away from Bluetooth when Safari opens the microphone.',steps:'<li><strong>One device:</strong> if noise playback and the microphone work at the same time, perform the entire measurement on the same laptop, phone, or tablet.</li><li><strong>iPhone/iPad exception:</strong> if Bluetooth disconnects, play the noise on any other device, for example <a href="#" class="noise-download">pinknoise.wav</a> from a DAW, and measure with the iPhone or iPad. Select <strong>Noise from another device</strong> before you start.</li><li>The only requirement is that the noise comes from the speaker and the measuring device receives a microphone signal.</li>'}};
const LEDE_TEXT={fi:'Toista pink noise kaiuttimen kautta, liikuta mikrofonia hitaasti kartion yli tai pidä se kiinteässä kohdassa ja vie tulos minimum-phase IR:nä.',en:'Play pink noise through the speaker, move the microphone slowly across the cone or keep it at a fixed position, and export a minimum-phase IR.'};
const DEVICE_TEXT={fi:'<strong>Laiteriippumaton:</strong> Voit käyttää yhtä laitetta tai jakaa toiston ja mittauksen useille laitteille. Läppäri, puhelin ja tabletti käyvät kaikki.',en:'<strong>Device independent:</strong> You can use one device or split playback and measurement between several devices. A laptop, phone, or tablet can all be used.'};
const MEASURE_HINT_TEXT={fi:'<strong>Valitse mittaustapa.</strong> Liikuta mikrofonia hitaasti pölykupin keskeltä kartion reunalle ja takaisin, tai pidä se halutussa kiinteässä kohdassa single-position IR:ää varten.<br><br><strong>Useita kaiuttimia samaan IR:ään:</strong> pidä mikrofonia saman mittauksen aikana jokaisen kaiuttimen edessä yhtä kauan, esimerkiksi 3 × 10 s. Tulos on niiden keskiarvo. Pidä etäisyys samana, sillä kovempi kaiutin painaa enemmän.',en:'<strong>Choose the measurement method.</strong> Move the microphone slowly from the dust cap toward the cone edge and back, or keep it at a chosen fixed position for a single-position IR.<br><br><strong>Several speakers in one IR:</strong> during one measurement, hold the microphone in front of each speaker for the same time, for example 3 × 10 s. The result is their average. Keep the distance the same, because a louder speaker counts for more.'};
const CONNECTION_TEXT={fi:'<strong>Muut liitännät:</strong> Bluetooth ei ole pakollinen. Kohinan voi toistaa USB-äänikortin tai muun ulostulon kautta. Mittausmikrofonin voi kytkeä äänikortin sisääntuloon, jos selain käyttää sitä mikrofonilähteenä. Valitse äänikortti järjestelmän oletussyötöksi ennen mittauksen valmistelua. Älä kytke vahvistimen kaiutinlähtöä äänikortin tuloon.',en:'<strong>Other connections:</strong> Bluetooth is not required. You can play the noise through a USB audio interface or another output. A measurement microphone can be connected to the interface input if the browser uses it as the microphone source. Select the interface as the system default input before preparing the measurement. Never connect a power amplifier speaker output to an audio interface input.'};
const LIBRARY_TEXT={fi:{title:'Ladattavat IR-mallit',info:'Kokeellisia käyttäjämittauksia, joiden äänenvoimakkuus on tasattu. Valeton GP-5 Bluetooth-liitäntänä ja Hughes & Kettner Stompman pääteasteena.',realmics:'Oikeat mikrofonit',misc:'Muut'},en:{title:'Downloadable IR samples',info:'Experimental user measurements, matched in loudness. Valeton GP-5 as the Bluetooth interface and Hughes & Kettner Stompman as the power amp.',realmics:'Real microphones',misc:'Other'}};
const LIBRARY_DEVICES={'macbooks':'MacBook Pro','iphone14':'iPhone 14','iphone11':'iPhone 11','iphone6':'iPhone 6','ipad-air3':'iPad Air 3','galaxytab':'Galaxy Tab','huawei':'Huawei'};
// Folder under ir-library: its files.
const LIBRARY_FILES={
  'realmics':['dh75at2035.wav','dh75longsc450.wav','dh75sc600.wav','dh75shortsc450.wav','dh75sl75c.wav','dh75sm57.wav','et90-20cmsc450.wav','et90at2035.wav','et90mb75.wav','et90move2sc450.wav','et90movesc450.wav','et90sc450.wav','et90sc600.wav','et90shurebg11.wav','et90sl75c.wav','et90sm57.wav','et90sm58.wav','et90superlux.wav','evm12lat2035.wav','evm12lsc450.wav','evm12lsc600.wav','evm12lsl75c.wav','evm12lsm57.wav','shark100sc450.wav','v60at2035.wav','v60sc450.wav','v60sc600.wav','v60sl75c.wav','v60sm57.wav'],
  'macbooks':['dh75mcbpro.wav','dh75mcbpromd421-MD421.wav','dh75mcbpror121-R121.wav','dh75mcbprorb100-RB100.wav','et90-2mcbpro.wav','et90mcbpro.wav','et90mcbpromd421-MD421.wav','et90mcbpror121-R121.wav','et90mcbprorb100-RB100.wav','evm12lmcbpro.wav','evm12lmcbpromd421-MD421.wav','evm12lmcbpror121-R121.wav','evm12lmcbprosm57-SM57.wav'],
  'iphone14':['Et90fixediphone14norm.wav','Et90iphone14norm.wav','G12h100iphone14nonorm.wav','G12k100iphone14norm.wav','V30iphone14norm.wav'],
  'iphone11':['Dh-75iphone11bright.wav','Dh-75iphone11brightmd421-MD421.wav','Dh-75iphone11brightr121-R121.wav','Dh-75iphone11brightrb100-RB100.wav','Dh-75iphone11brights57-SM57.wav','Dh75iphon11maximized.wav','Et90-fixedposition-normalized-iphone11.wav','Et90iphon11maximized 2.wav','Et90iphon11maximized.wav','Et90iphon11maximized2.wav','Et90iphon11maximized3.wav','Et90iphon11maximizedmd421-MD421.wav','Et90iphon11maximizedr121-R121.wav','Et90iphon11maximizedrb100-RB100.wav','Et90iphon11maximizedsm57-SM57.wav','Et90nonormalization-iphone11.wav','Et90normalized-iphone11.wav','Evm12l1970iphone11.wav','Evm12l2iphone11.wav','firsttestever-et90-iphone11.wav','G12-60iphone11.wav','G12-60iphone11md421-MD421.wav','G12-60iphone11r121-R121.wav','G12-60iphone11rb100-RB100.wav','G12-60iphone11sm57-SM57.wav','G12h100-nonormalization-iphone11.wav','G12h100-normalized-iphone11.wav','G12h100fixed-iphone11.wav','G12h100lesspresenceiphone11.wav','G12k100norm-iphone11.wav','orangeV30-iphone11.wav','orangeV30cabwizardnonormalization-iphone11.wav','Shark100iphone11.wav','Shark2iphone11.wav','Unknowniphone11.wav','Zombie2v30iphone11.wav','Zombie2v30iphone11morevol.wav','Zombie2v30iphone11r121-R121.wav','Zombie2v30iphone11rb100-RB100.wav','Zombie2v30iphone11senn421-MD421.wav','Zombie2v30iphone11shure57-SM57.wav'],
  'iphone6':['Dh-75iphone6.wav','Dh-75iphone6md421-MD421.wav','Dh-75iphone6r121-R121.wav','Dh-75iphone6rb100-RB100.wav','Dh-75iphone6sm57-SM57.wav','Et90iphone6.wav','Et90iphone6md421-MD421.wav','Et90iphone6r121-R121.wav','Et90iphone6rb100-RB100.wav','Et90iphone6sm57-SM57.wav'],
  'ipad-air3':['Et90ipad.wav','Evm12l1970ipad.wav','Evm12l2ipad.wav','G12h100ipad.wav','G12k100ipad.wav','Shark1002ipad.wav','Shark100ipad.wav','Unknownipad.wav','V30ipad.wav'],
  'galaxytab':['Et90galaxytab1.wav','Et90galaxytab2.wav','G12h100galaxytab.wav','G12k100galaxytab.wav','G12k100galaxytab2.wav','V30galaxytab.wav','V30galaxytab2.wav'],
  'huawei':['dh75huawei.wav','et90huawei.wav','evm12lhuawei.wav','g12h100huawei.wav','g12k100huawei.wav','Sharkhuawei.wav','v30huawei.wav'],
  'misc':['room-et90-g12h100-v30-laptop-mb-pro.wav','Wholechain.wav','Wholechain2.wav','Wholechain3.wav','Wholechain4.wav']
};
let currentLang=localStorage.getItem('cabIrLang')||'en';
const t=k=>I18N[currentLang][k]||k;
function lead(sel,text){const e=$(sel);if(e&&e.firstChild)e.firstChild.nodeValue=text+' '}
function applyLanguage(lang){currentLang=lang;localStorage.setItem('cabIrLang',lang);document.documentElement.lang=lang;$('#langFi').classList.toggle('active',lang==='fi');$('#langEn').classList.toggle('active',lang==='en');$('.hero h2').innerHTML=t('hero');$('.hero .eyebrow').textContent=t('proto');$('.steps').setAttribute('aria-label',t('steps'));$('#spectrum').setAttribute('aria-label',t('spectrum'));$('#impulse').setAttribute('aria-label',t('impulse'));$('.lede').textContent=t('lede');$$('.step span').forEach((e,i)=>e.textContent=[t('setup'),t('measure'),t('export')][i]);$('.ios-guide .eyebrow').textContent=t('iphone');$('.ios-guide h3').textContent=t('twoDevices');$('.ios-guide div p:last-child').textContent=t('iosWhy');$('.ios-guide ol').innerHTML=t('iosSteps');$('.section-title .eyebrow').textContent=t('signal');$('.section-title h3').textContent=t('settings');lead('label:has(#duration)',t('duration'));lead('label:has(#band)',t('band'));lead('label:has(#smoothing)',t('smoothing'));$$('#smoothing option').forEach(o=>o.textContent='1/'+o.value+' '+t('octave'));lead('label:has(#lowBoost)',t('bass'));lead('label:has(#irLength)',t('irLength'));lead('label:has(#outputGain)',t('level'));const opts=$$('#lowBoost option');[t('off'),t('light'),t('normal'),t('strong')].forEach((x,i)=>opts[i].textContent=x);$('details summary').textContent=t('safety');$('details p').textContent=t('safetyText');$('#noiseTestBtn').textContent=state.noise?t('stopNoise'):t('playNoise');$('#noiseDownloadBtn').textContent=t('noiseFile');$('#prepareBtn').textContent=t('prepare');$('#toBlendBtn').textContent=t('toBlend');if(!$('#statusPill').classList.contains('live'))$('#statusPill').textContent=state.noise?t('noisePlaying'):t('ready');if(!state.frames)$('#measureTitle').textContent=t('waiting');$('.level>span').textContent=t('micLevel');$('.hint p').innerHTML=t('move');$('#measureBtn').textContent=t('start');$('#externalNoiseLabel').textContent=t('externalNoise');$('#stopBtn').textContent=t('stop');$('#resultStatus').textContent=t('ir_'+$('#exportLevel').value);$('#exportLevelLabel').textContent=t('exportLevel');$$('#exportLevel option').forEach(o=>o.textContent=t('level_'+o.value));$$('.result-card dt').forEach((e,i)=>e.textContent=[t('length'),t('time'),t('format'),t('resonance')][i]);lead('label:has(#filename)',t('filename'));updateFileHint();$('#loadIrBtn').textContent=t('loadIr');$('#mixBtn').textContent=t('mixIr');$('#mixLabel').textContent=t('mixShare');$('#mixLevelLabel').textContent=t('mixLevel');renderMix();$$('#mixLevel option').forEach(o=>o.textContent=t('mixLevel_'+o.value));$('#downloadBtn').textContent=t('download');$('#againBtn').textContent=t('again');$('#restartBtn').textContent=t('restart');const fs=$$('footer span');fs[0].textContent=t('local');fs[1].textContent=t('noServer');fs[2].textContent=t('version')}
function updateClipText(){$('#clipWarningText').textContent=CLIP_TEXT[currentLang].warning;$('#resultClipWarningText').textContent=CLIP_TEXT[currentLang].result}
function updateLevelCheckText(){if(!state.preflightRaf)$('#checkLevelBtn').textContent=LEVEL_CHECK_TEXT[currentLang].button}
function updateBandText(){const opts=$$('#band option');opts[0].textContent=BAND_TEXT[currentLang].experimental;opts[1].textContent=BAND_TEXT[currentLang].bass;[...opts].slice(2).forEach(o=>{const[lo,hi]=o.value.split(',');o.textContent=`${lo}–${(+hi).toLocaleString(currentLang)} Hz`})}
function updateGuideText(){const x=GUIDE_TEXT[currentLang];$('.lede').textContent=LEDE_TEXT[currentLang];$('.ios-guide .eyebrow').textContent=x.eyebrow;$('.ios-guide h3').textContent=x.title;$('.ios-guide div p:last-child').textContent=x.why;$('.ios-guide ol').innerHTML=x.steps;$('#deviceNote').innerHTML=DEVICE_TEXT[currentLang];$('.hint p').innerHTML=MEASURE_HINT_TEXT[currentLang]}
function updateConnectionText(){$('#connectionNote').innerHTML=CONNECTION_TEXT[currentLang]}
const downloadNames={
  'Unknownipad.wav':'DH-75 100 W - iPad Air 3.wav',
  'Unknowniphone11.wav':'DH-75 100 W - iPhone 11.wav'
};
function renderLibrary(){const x=LIBRARY_TEXT[currentLang];const groups=Object.entries(LIBRARY_FILES);$('#libraryTitle').textContent=`${x.title} (${groups.reduce((n,g)=>n+g[1].length,0)})`;$('#libraryInfo').textContent=x.info;$('#irLibrary').innerHTML=groups.map(([dir,files])=>`<div class="ir-group"><h4>${x[dir]||LIBRARY_DEVICES[dir]}</h4>${files.map(name=>`<a href="ir-library/${dir}/${encodeURIComponent(name)}" download="${downloadNames[name] || name}">${downloadNames[name] || name}</a>`).join('')}</div>`).join('')}
function updateVersion(){
  const fi=currentLang==='fi';
  $('#toneLabel').textContent=fi?'Sävymuokkaus · kokeellinen':'Tone alterations · experimental';
  $('#tone').options[0].textContent=fi?'Ei mikrofonisävyä':'No microphone tone';
  $('#toneHelp').textContent=fi?'Suuntaa-antava EQ lisätään vain vietävään tiedostoon. IR:n oma mikrofonisävy jää mukaan. V-EQ on Mesa Boogien graafisen EQ:n klassinen V: basso ja diskantti ylös, keskialue alas.':'Approximate EQ applied only to the exported file. The IR’s own microphone tone remains. V-EQ is the classic V of the Mesa Boogie graphic EQ: bass and treble up, mids down.';
  $('#appVersion').textContent=fi?'Versio 0.26.0':'Version 0.26.0';
}
$('#langFi').onclick=()=>{applyLanguage('fi');updateClipText();updateLevelCheckText();updateBandText();updateGuideText();updateConnectionText();renderLibrary();updateVersion()};$('#langEn').onclick=()=>{applyLanguage('en');updateClipText();updateLevelCheckText();updateBandText();updateGuideText();updateConnectionText();renderLibrary();updateVersion()};
const duration=$('#duration'), gain=$('#outputGain');
// Local date and time, for example cabinet-ir-2027-01-01-14-32-05 (the sv locale writes dates this way), so each measurement gets its own name.
const defaultName=()=>`cabinet-ir-${new Date().toLocaleString('sv').replace(/\D+/g,'-')}`;
const safeName=raw=>(raw.replace(/\.wav$/i,'').trim()||state.autoName).replace(/[^a-zA-Z0-9äöåÄÖÅ_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)||'cabinet-ir';
const toneKeys=()=>[$('#tone').value,$('#toneVeq').checked?'V-EQ':''].filter(Boolean);
// state.mix lists the blended IRs, the measured or opened one first. The sliders are weights; a share is the weight divided by their sum.
const mixShares=()=>{const sum=state.mix.reduce((s,m)=>s+m.weight,0);return state.mix.map((m,k)=>sum?m.weight/sum:k?0:1)};
const mixParts=()=>{const s=mixShares();return state.mix.flatMap((m,k)=>k&&s[k]?[`mix${Math.round(s[k]*100)}`,safeName(m.name)]:[])};
const fileName=()=>[safeName($('#filename').value),...mixParts(),...toneKeys()].join('-').slice(0,200)+'.wav';
function updateFileHint(){$('#filenameHint').textContent=`${t('savedAs')}: ${fileName()}`}
state.autoName=$('#filename').value=defaultName();$('#filename').oninput=updateFileHint;
// Each new measurement gets its own file name: the default name is renewed, and a name typed by the user gets a running
// number (v30, v30-2, v30-3) once a file has been saved with it.
function nextName(){
  const f=$('#filename'),name=f.value.trim();
  if(!name||name===state.autoName){state.autoName=f.value=defaultName();return}
  if(name!==state.savedName)return;
  if(name!==state.numberedName){state.ownName=name.replace(/\.wav$/i,'');state.take=1}
  f.value=state.numberedName=`${state.ownName}-${++state.take}`;
}
duration.oninput=()=>{$('#durationOut').value=`${duration.value} s`;$('#timer').textContent=`00:${String(duration.value).padStart(2,'0')}`};
gain.oninput=()=>$('#gainOut').textContent=`${Math.round(gain.value*100)} %`;
$('#band').onchange=()=>{if($('#band').value==='20,16000')toast(BAND_TEXT[currentLang].warning)};
$$('.step').forEach(b=>b.onclick=()=>show(b.dataset.view));
function show(id){$$('.view,.step').forEach(x=>x.classList.toggle('active',x.id===id||x.dataset.view===id))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200)}

async function prepare(){
  try{
    if(!state.ctx)state.ctx=new (window.AudioContext||window.webkitAudioContext)({sampleRate:48000}); await state.ctx.resume();
    if(!state.stream)state.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1}});
    if(!state.source){state.source=state.ctx.createMediaStreamSource(state.stream);state.analyser=state.ctx.createAnalyser();state.analyser.fftSize=32768;state.analyser.smoothingTimeConstant=0;state.source.connect(state.analyser)}
    $('#statusPill').textContent=t('micOk');show('measure');drawIdle();
  }catch(e){toast(t('micError'));console.error(e)}
}
$('#prepareBtn').onclick=()=>{stopNoise();prepare()};
$('#toBlendBtn').onclick=()=>{show('export');$('#loadIrBtn').scrollIntoView({block:'center'})};

function pinkNoiseWav(level,seconds){
  const sr=48000,n=sr*seconds,samples=new Float32Array(n);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,peak=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;const x=b0+b1+b2+b3+b4+b5+b6+w*.5362;b6=w*.115926;samples[i]=x;peak=Math.max(peak,Math.abs(x))}
  const buf=new ArrayBuffer(44+n*2),v=new DataView(buf),s=(o,x)=>[...x].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');v.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.round(samples[i]/peak*32767*level),true);
  return new Blob([buf],{type:'audio/wav'});
}
function makePinkNoiseMedia(level){
  state.noiseUrl=URL.createObjectURL(pinkNoiseWav(level,8));const audio=new Audio(state.noiseUrl);audio.loop=true;audio.preload='auto';audio.setAttribute('playsinline','');return audio;
}
function stopNoise(){
  if(state.noise){state.noise.pause();state.noise.removeAttribute('src');state.noise.load();state.noise=null}if(state.noiseUrl){URL.revokeObjectURL(state.noiseUrl);state.noiseUrl=null}
  const b=$('#noiseTestBtn');if(b){b.textContent=t('playNoise');b.classList.remove('testing')}
}
async function toggleNoiseTest(){
  if(state.noise){stopNoise();$('#statusPill').textContent=t('ready');return}
  state.noise=makePinkNoiseMedia(Number(gain.value));try{await state.noise.play();this.textContent=t('stopNoise');this.classList.add('testing');$('#statusPill').textContent=t('noisePlaying');toast(t('noiseToast'))}catch(e){stopNoise();toast(t('playBlocked'));console.error(e)}
}
$('#noiseTestBtn').onclick=toggleNoiseTest;
// 60 s file for a DAW or another player. Peak -6 dBFS gives roughly -20 dBFS RMS, a common pink noise test level.
// Delegated so links inside translated guide text, which is re-rendered on language change, work too.
document.addEventListener('click',e=>{if(!e.target.closest('.noise-download'))return;e.preventDefault();const a=document.createElement('a');a.href=URL.createObjectURL(pinkNoiseWav(.5,60));a.download='pinknoise.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
function inputStats(){const td=new Float32Array(state.analyser.fftSize);state.analyser.getFloatTimeDomainData(td);let ss=0,peak=0,clipped=0;for(const x of td){ss+=x*x;const ax=Math.abs(x);peak=Math.max(peak,ax);if(ax>=.985)clipped++}return{db:20*Math.log10(Math.sqrt(ss/td.length)+1e-8),peak,clipping:peak>=.97||clipped>td.length*.0005}}
function preflightTick(){const arr=new Float32Array(state.analyser.frequencyBinCount);state.analyser.getFloatFrequencyData(arr);drawSpectrum(arr);const s=inputStats();if(s.db>=-40||s.peak>=.03)state.preflightAdequate=true;if(s.clipping)state.preflightClipped=true;$('#levelBar').style.width=`${Math.max(0,Math.min(100,(s.db+60)*1.8))}%`;$('#levelBar').style.background=s.clipping?'#ff7448':'';$('#levelText').value=`${s.db.toFixed(1)} dB`;const out=$('#levelCheckResult');out.textContent=`${LEVEL_CHECK_TEXT[currentLang].checking} ${s.db.toFixed(1)} dB`;if(performance.now()<state.preflightEnds){state.preflightRaf=requestAnimationFrame(preflightTick);return}state.preflightRaf=0;$('#checkLevelBtn').disabled=false;$('#checkLevelBtn').textContent=LEVEL_CHECK_TEXT[currentLang].button;out.className='level-check '+(state.preflightClipped?'danger':state.preflightAdequate?'good':'quiet');out.textContent=state.preflightClipped?LEVEL_CHECK_TEXT[currentLang].danger:state.preflightAdequate?LEVEL_CHECK_TEXT[currentLang].good:LEVEL_CHECK_TEXT[currentLang].quiet}
function startLevelCheck(){if(!state.analyser)return;cancelAnimationFrame(state.preflightRaf);state.preflightAdequate=false;state.preflightClipped=false;state.preflightEnds=performance.now()+5000;const out=$('#levelCheckResult');out.hidden=false;out.className='level-check';$('#checkLevelBtn').disabled=true;$('#checkLevelBtn').textContent=LEVEL_CHECK_TEXT[currentLang].checking;preflightTick()}
$('#checkLevelBtn').onclick=startLevelCheck;
async function startMeasure(){
  cancelAnimationFrame(state.preflightRaf);state.preflightRaf=0;$('#checkLevelBtn').disabled=false;stopNoise();await prepare(); state.sum=new Float64Array(state.analyser.frequencyBinCount);state.frames=0;state.clipHold=0;state.clipNotified=false;state.clipDetected=false;$('#clipWarning').hidden=true;$('#resultClipWarning').hidden=true;$('#levelBar').style.background='';state.ends=performance.now()+Number(duration.value)*1000;
  if(!$('#externalNoise').checked){state.noise=makePinkNoiseMedia(Number(gain.value));try{await state.noise.play()}catch(e){toast(t('playBlocked'));console.error(e);return}}
  $('#measureBtn').hidden=true;$('#stopBtn').hidden=false;$('#measureTitle').textContent=t('measuring');$('#statusPill').textContent='LIVE';$('#statusPill').classList.add('live');tick();
}
$('#measureBtn').onclick=startMeasure;$('#stopBtn').onclick=finish;
$('#externalNoise').checked=localStorage.getItem('cabIrExternalNoise')==='1';$('#externalNoise').onchange=e=>localStorage.setItem('cabIrExternalNoise',e.target.checked?'1':'0');
function tick(){
  const arr=new Float32Array(state.analyser.frequencyBinCount);state.analyser.getFloatFrequencyData(arr);for(let i=0;i<arr.length;i++)if(Number.isFinite(arr[i]))state.sum[i]+=10**(arr[i]/20);state.frames++;
  const td=new Float32Array(state.analyser.fftSize);state.analyser.getFloatTimeDomainData(td);let ss=0,peak=0,clipped=0;for(const x of td){ss+=x*x;const ax=Math.abs(x);peak=Math.max(peak,ax);if(ax>=.985)clipped++}const db=20*Math.log10(Math.sqrt(ss/td.length)+1e-8),isClipping=peak>=.97||clipped>td.length*.0005;if(isClipping){state.clipDetected=true;state.clipHold=45;if(!state.clipNotified){state.clipNotified=true;toast(CLIP_TEXT[currentLang].toast)}}else state.clipHold=Math.max(0,state.clipHold-1);$('#clipWarning').hidden=state.clipHold===0;$('#levelBar').style.background=state.clipHold?'#ff7448':'';$('#levelBar').style.width=`${Math.max(0,Math.min(100,(db+60)*1.8))}%`;$('#levelText').value=`${db.toFixed(1)} dB`;
  const left=Math.max(0,state.ends-performance.now());$('#timer').textContent=`00:${String(Math.ceil(left/1000)).padStart(2,'0')}`;drawSpectrum(arr);if(left<=0)finish();else state.raf=requestAnimationFrame(tick)
}
function finish(){
  cancelAnimationFrame(state.raf);stopNoise();if(!state.frames)return;
  const mag=Float64Array.from(state.sum,x=>x/state.frames);compensatePinkNoise(mag,state.ctx.sampleRate,state.analyser.fftSize);const view=mag.slice();smoothFractionalOctave(view,state.ctx.sampleRate,state.analyser.fftSize,6);const res=estimateResonance(view,state.ctx.sampleRate,state.analyser.fftSize);drawMeasured(view,res);compensateLowShelf(mag,state.ctx.sampleRate,state.analyser.fftSize,Number($('#lowBoost').value));const oct=Number($('#smoothing').value);smoothFractionalOctave(mag,state.ctx.sampleRate,state.analyser.fftSize,oct);
  const [lo,hi]=$('#band').value.split(',').map(Number);taperBand(mag,state.ctx.sampleRate,state.analyser.fftSize,lo,hi);const n=Number($('#irLength').value);const ir=minimumPhase(mag,n);windowImpulse(ir);peakLevel(ir,.92);
  nextName();
  showResult(ir,'Minimum-phase cabinet IR',res,state.clipDetected);$('#measureBtn').hidden=false;$('#stopBtn').hidden=true;$('#measureTitle').textContent=t('ready');$('#statusPill').classList.remove('live');$('#statusPill').textContent=t('irReady');show('export');
}
function showResult(ir,title,res,clipped){state.mix=[{name:title,ir,gain:1,weight:50}];renderMix();$('.result-card').hidden=false;$('#resultTitle').textContent=title;$('#resultLength').textContent=`${ir.length} samples`;$('#resultMs').textContent=`${(ir.length/48).toFixed(1)} ms`;$('#resultResonance').textContent=res?`≈ ${res} Hz`:'–';$('#resultClipWarning').hidden=!clipped;rebuildOutput()}
// Own IR: resampled to 48 kHz by the browser, first channel only. Longer files are not cabinet IRs.
async function decodeIR(file){const audio=await new OfflineAudioContext(1,1,48000).decodeAudioData(await file.arrayBuffer());if(audio.duration>5)throw new Error('IR longer than 5 s');return audio.getChannelData(0).slice()}
async function loadIR(file){const ir=await decodeIR(file);state.autoName=$('#filename').value=safeName(file.name);showResult(ir,file.name,0,false)}
// Without a measured or opened IR the first added one takes its place, so blending needs no microphone. Added IRs start with the same
// weight as the first. The gain makes an IR as loud as the first, measured as in normalizeLevel.
async function loadMix(file){if(!state.mix.length)return loadIR(file);const base=state.mix[0].ir,ir=alignTo(base,await decodeIR(file));state.mix.push({name:file.name,ir,gain:Math.sqrt(pinkPower(base)/(pinkPower(ir)||1)),weight:50});renderMix();rebuildOutput()}
function renderMix(){
  $('#mixField').hidden=state.mix.length<2;
  $('#mixList').replaceChildren(...state.mix.map((m,k)=>{
    const row=$('#mixRow').content.firstElementChild.cloneNode(true),slider=row.querySelector('input'),remove=row.querySelector('button');
    row.querySelector('span').textContent=m.name;slider.setAttribute('aria-label',m.name);slider.value=m.weight;
    slider.oninput=()=>{m.weight=Number(slider.value);rebuildOutput()};
    remove.hidden=!k;remove.setAttribute('aria-label',`${t('mixRemove')}: ${m.name}`);
    remove.onclick=()=>{state.mix.splice(k,1);renderMix();rebuildOutput()};
    return row;
  }));
  showShares();
}
function showShares(){const s=mixShares();$$('#mixList output').forEach((o,k)=>o.textContent=`${Math.round(s[k]*100)} %`)}
// Added IR for the blend: its start is moved to the start of the first IR (first sample above 10 % of the peak), so a time difference
// does not cancel frequencies. Polarity is matched to the first IR, which also sets the length.
function alignTo(a,b){
  const start=x=>{const limit=peakOf(x)*.1;return x.findIndex(v=>Math.abs(v)>=limit)},shift=start(b)-start(a),out=a.map((_,i)=>b[i+shift]||0);
  windowImpulse(out);
  let ab=0;for(let i=0;i<a.length;i++)ab+=a[i]*out[i];
  return ab<0?out.map(v=>-v):out;
}
function pickIR(load,multiple=false){const input=$('#irFile');input.multiple=multiple;input.onchange=async()=>{for(const file of [...input.files])try{await load(file)}catch(e){toast(`${file.name}: ${t('loadFailed')}`);console.error(e)}input.value=''};input.click()}
$('#loadIrBtn').onclick=()=>pickIR(loadIR);
$('#mixBtn').onclick=()=>pickIR(loadMix,true);
$('#mixLevel').onchange=rebuildOutput;
function smoothFractionalOctave(a,sr,n,frac){const copy=a.slice();for(let i=1;i<a.length;i++){const f=i*sr/n,w=Math.max(1,Math.round(i*(2**(1/(2*frac))-2**(-1/(2*frac))))),l=Math.max(1,i-w),h=Math.min(a.length-1,i+w);let sum=0,c=0;for(let j=l;j<=h;j++){sum+=copy[j];c++}a[i]=sum/c}}
// Resonance estimate from the 1/6-octave smoothed response a: the highest peak between 50 and 250 Hz that stands at least 1 dB above
// the lowest point on both sides of it in that range. Read before bass compensation and band taper, which tilt the low end. 0 = no peak.
function estimateResonance(a,sr,n){const lo=Math.ceil(50*n/sr),hi=Math.floor(250*n/sr),min=(s,e)=>Math.min(...a.subarray(s,e));let best=0;for(let i=lo+1;i<hi;i++)if(a[i]>a[i-1]&&a[i]>=a[i+1]&&a[i]>10**(1/20)*Math.max(min(lo,i),min(i+1,hi+1))&&(!best||a[i]>a[best]))best=i;return best?Math.round(best*sr/n):0}
function compensatePinkNoise(a,sr,n){for(let i=1;i<a.length;i++){const f=i*sr/n;a[i]*=Math.sqrt(f/1000)}a[0]=a[1]}
function compensateLowShelf(a,sr,n,db){if(!db)return;const lo=180,hi=600,span=Math.log2(hi/lo);for(let i=1;i<a.length;i++){const f=i*sr/n,x=Math.max(0,Math.min(1,Math.log2(hi/Math.max(f,1))/span)),shape=x*x*(3-2*x);a[i]*=10**(db*shape/20)}a[0]=a[1]}
function taperBand(a,sr,n,lo,hi){for(let i=0;i<a.length;i++){const f=i*sr/n;let t=1;if(f<lo)t=Math.max(0,f/lo);if(f>hi)t=Math.max(0,(sr/2-f)/(sr/2-hi));a[i]*=t}a[0]=a[1]}
function fft(re,im,inverse=false){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}for(let len=2;len<=n;len<<=1){const ang=(inverse?2:-2)*Math.PI/len,wlr=Math.cos(ang),wli=Math.sin(ang);for(let i=0;i<n;i+=len){let wr=1,wi=0;for(let j=0;j<len/2;j++){const u=i+j,v=u+len/2,tr=re[v]*wr-im[v]*wi,ti=re[v]*wi+im[v]*wr;re[v]=re[u]-tr;im[v]=im[u]-ti;re[u]+=tr;im[u]+=ti;[wr,wi]=[wr*wlr-wi*wli,wr*wli+wi*wlr]}}}if(inverse)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
function minimumPhase(mag,outN){let n=1;while(n<Math.max(outN*2,(mag.length-1)*2))n<<=1;const re=new Float64Array(n),im=new Float64Array(n);for(let k=0;k<=n/2;k++){const idx=Math.min(mag.length-1,Math.round(k*(mag.length-1)/(n/2)));re[k]=Math.log(Math.max(1e-9,mag[idx]));if(k>0&&k<n/2)re[n-k]=re[k]}fft(re,im,true);for(let i=1;i<n/2;i++)re[i]*=2;for(let i=n/2+1;i<n;i++)re[i]=0;im.fill(0);fft(re,im);for(let i=0;i<n;i++){const e=Math.exp(re[i]);re[i]=e*Math.cos(im[i]);im[i]=e*Math.sin(im[i])}fft(re,im,true);return Float32Array.from(re.slice(0,outN))}
function windowImpulse(a){for(let i=0;i<a.length;i++){const fade=i>a.length*.82?.5*(1+Math.cos(Math.PI*(i-a.length*.82)/(a.length*.18))):1;a[i]*=fade}}
// Loudness normalization: scale every IR so that pink noise (80 Hz-16 kHz) played through it has the same power.
// Pink noise is close to a guitar signal, so different IRs play about equally loud. Target 29 is as loud as the most
// limited IR of the reference collection goes without clipping; an IR that would still exceed 0 dBFS stops there.
function pinkPower(a){let n=4096;while(n<a.length*2)n*=2;const re=new Float64Array(n),im=new Float64Array(n);re.set(a);fft(re,im);let sum=0;for(let k=Math.ceil(80*n/48000);k<=16000*n/48000;k++)sum+=(re[k]**2+im[k]**2)/k;return sum}
function normalizeLevel(a){const scale=Math.min(Math.sqrt(29/(pinkPower(a)||1)),1/(peakOf(a)||1));for(let i=0;i<a.length;i++)a[i]*=scale}
function peakOf(a){let peak=0;for(const x of a)peak=Math.max(peak,Math.abs(x));return peak}
function peakLevel(a,target){const scale=target/(peakOf(a)||1);for(let i=0;i<a.length;i++)a[i]*=scale}
// Illustrative voicings in dB, not calibration data. Interpolate on a log-frequency axis.
const toneHz=[20,50,100,200,500,1000,2000,3500,5000,7000,10000,15000,20000];
const tones={
  SM57: [-16,-9,-5,-2,0,0,1,4,6,3,4,-5,-15],
  RB100:[-6,-1,1,1.5,1,0,-0.5,-1,-2,-3,-5,-8,-14],
  MD421:[-9,-3,-1,0,0,0,1,2.5,3.5,4,2,-2,-10],
  R121: [-5,-1,0.5,1,0,0,0,-0.5,0,-1,-2,-5,-11]
};
// Slider positions of the "Classic Boogie V-Curve" drawing in the Mesa Five-Band Graphic manual (bands 80, 240, 750, 2200, 6600 Hz, ±12 dB).
const veqHz=[20,80,240,750,2200,6600,20000],veq=[2,7,4,-9,4,7,3];
// The EQ is a minimum-phase filter convolved onto the IR, so an own IR keeps its phase.
function voicedIR(base,keys){
  if(!keys.length)return base.slice();
  const mag=new Float32Array(4097).fill(1);
  for(const key of keys){
    const [hz,db]=key==='V-EQ'?[veqHz,veq]:[toneHz,tones[key]];
    let j=1;
    for(let i=0;i<mag.length;i++){
      const f=Math.max(20,Math.min(20000,i*24000/4096));
      while(f>hz[j])j++;
      const mix=Math.log(f/hz[j-1])/Math.log(hz[j]/hz[j-1]);
      mag[i]*=10**((db[j-1]+mix*(db[j]-db[j-1]))/20);
    }
  }
  const eq=minimumPhase(mag,2048),ir=new Float32Array(base.length);
  for(let i=0;i<ir.length;i++){let sum=0;for(let k=Math.min(i,eq.length-1);k>=0;k--)sum+=eq[k]*base[i-k];ir[i]=sum}
  windowImpulse(ir);
  return ir;
}
$('#tone').onchange=$('#toneVeq').onchange=rebuildOutput;
function blendedIR(){const s=mixShares(),equal=$('#mixLevel').value==='equal';return state.mix[0].ir.map((_,i)=>state.mix.reduce((sum,m,k)=>sum+m.ir[i]*(equal?m.gain:1)*s[k],0))}
function rebuildOutput(){updateFileHint();if(!state.mix.length)return;showShares();state.ir=voicedIR(blendedIR(),toneKeys());const mode=$('#exportLevel').value;if(mode==='normalize')normalizeLevel(state.ir);else peakLevel(state.ir,mode==='maximize'?1:Math.min(1,peakOf(state.ir)));state.wav=wav24(state.ir,48000);$('#resultStatus').textContent=t('ir_'+mode);drawImpulse()}
function wav24(samples,sr){const b=new ArrayBuffer(44+samples.length*3),v=new DataView(b),s=(o,x)=>[...x].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');v.setUint32(4,36+samples.length*3,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*3,true);v.setUint16(32,3,true);v.setUint16(34,24,true);s(36,'data');v.setUint32(40,samples.length*3,true);samples.forEach((x,i)=>{let q=Math.round(Math.max(-1,Math.min(1,x))*8388607);if(q<0)q+=16777216;v.setUint8(44+i*3,q&255);v.setUint8(45+i*3,(q>>8)&255);v.setUint8(46+i*3,(q>>16)&255)});return new Blob([b],{type:'audio/wav'})}
function canvasBase(c){const x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.strokeStyle='#293029';x.lineWidth=1;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,h*i/6);x.lineTo(w,h*i/6);x.stroke()}return[x,w,h]}
function drawSpectrum(a){const [x,w,h]=canvasBase($('#spectrum'));x.beginPath();for(let p=0;p<w;p++){const f=40*(16000/40)**(p/w),i=Math.min(a.length-1,Math.round(f*state.analyser.fftSize/state.ctx.sampleRate)),db=a[i],y=h-Math.max(0,Math.min(h,(db+90)/90*h));p?x.lineTo(p,y):x.moveTo(p,y)}x.strokeStyle='#d6ff37';x.lineWidth=3;x.stroke()}
// After a measurement the spectrum keeps the averaged response the resonance was read from, with the resonance marked.
function drawMeasured(a,res){drawSpectrum(Float32Array.from(a,v=>20*Math.log10(v+1e-9)));if(!res)return;const c=$('#spectrum'),x=c.getContext('2d'),p=c.width*Math.log(res/40)/Math.log(16000/40);x.strokeStyle=x.fillStyle='#ff7448';x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.moveTo(p,0);x.lineTo(p,c.height);x.stroke();x.setLineDash([]);x.font='700 30px ui-monospace,monospace';x.fillText(`≈ ${res} Hz`,p+10,38)}
function drawIdle(){const n=2048,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=-70+8*Math.sin(i/50);drawSpectrum(a)}
function drawImpulse(){const [x,w,h]=canvasBase($('#impulse'));x.beginPath();for(let p=0;p<w;p++){const i=Math.min(state.ir.length-1,Math.floor(p/w*state.ir.length)),y=h/2-state.ir[i]*h*.44;p?x.lineTo(p,y):x.moveTo(p,y)}x.strokeStyle='#ff7448';x.lineWidth=2;x.stroke()}
$('#downloadBtn').onclick=()=>{if(!state.wav)return;const a=document.createElement('a');a.href=URL.createObjectURL(state.wav);a.download=fileName();a.click();state.savedName=$('#filename').value.trim();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#againBtn').onclick=()=>{duration.oninput();prepare()};
$('#restartBtn').onclick=()=>{show('setup');scrollTo(0,0)};
$('#exportLevel').onchange=rebuildOutput;
applyLanguage(currentLang);
updateClipText();
updateLevelCheckText();
updateBandText();
updateGuideText();
updateConnectionText();
renderLibrary();
updateVersion();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
