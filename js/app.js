// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
const T={
title:['El principio de exclusión de Pauli','Le principe d’exclusion de Pauli','The Pauli exclusion principle'],
lead:['Dos fermiones idénticos no pueden ocupar el mismo estado cuántico. Compruébalo tú.','Deux fermions identiques ne peuvent pas occuper le même état quantique. Vérifiez-le.','Two identical fermions cannot occupy the same quantum state. Test it yourself.'],
theme:['Claro / oscuro','Clair / sombre','Light / dark'],
h1:['Construye un átomo','Construisez un atome','Build an atom'],
p1:['Elige un espín y pulsa una caja. Pauli prohíbe; Aufbau y Hund solo indican cuál es el estado fundamental.','Choisissez un spin puis une case. Pauli interdit ; Aufbau et Hund indiquent seulement l’état fondamental.','Pick a spin, then a box. Pauli forbids; Aufbau and Hund only tell you which state is the ground state.'],
erase:['Borrar','Effacer','Erase'],load:['Cargar estado fundamental','Charger l’état fondamental','Load ground state'],clear:['Vaciar','Vider','Empty'],
c1:['Reto: carbono fundamental','Défi : carbone fondamental','Challenge: ground-state carbon'],
c2:['Reto: oxígeno que viole Hund, no Pauli','Défi : oxygène violant Hund, pas Pauli','Challenge: oxygen breaking Hund, not Pauli'],
win:['¡Reto superado!','Défi réussi !','Challenge solved!'],
blocked:['Prohibido por Pauli, ya hay un electrón con (n, l, mₗ, mₛ) =','Interdit par Pauli, un électron a déjà (n, l, mₗ, mₛ) =','Forbidden by Pauli, an electron already has (n, l, mₗ, mₛ) ='],
ground:['Estado fundamental','État fondamental','Ground state'],
excited:['Permitido por Pauli, pero no es el estado fundamental (orden de llenado)','Permis par Pauli, mais pas l’état fondamental (ordre de remplissage)','Allowed by Pauli, but not the ground state (filling order)'],
hund:['Permitido por Pauli, pero incumple Hund en','Permis par Pauli, mais enfreint Hund en','Allowed by Pauli, but breaks Hund in'],
h2:['Dos partículas en una caja','Deux particules dans une boîte','Two particles in a box'],
p2:['El signo se aplica al estado completo, posición y espín. Electrones con espines opuestos en singlete sí pueden coincidir en el mismo punto.','Le signe s’applique à l’état complet, position et spin. Des électrons en singulet peuvent se trouver au même point.','The sign applies to the full state, position and spin. Electrons in a singlet can be found at the same point.'],
anti:['Espacial antisimétrica (triplete)','Spatiale antisymétrique (triplet)','Antisymmetric space (triplet)'],
sym:['Simétrica (singlete o bosones)','Symétrique (singulet ou bosons)','Symmetric (singlet or bosons)'],
dist:['Distinguibles','Discernables','Distinguishable'],
axes:['Ejes: posición x₁ y x₂. Brillo: |Ψ|². La línea marca x₁ = x₂.','Axes : positions x₁ et x₂. Luminosité : |Ψ|². La ligne marque x₁ = x₂.','Axes: positions x₁ and x₂. Brightness: |Ψ|². The line marks x₁ = x₂.'],
node:['En la diagonal la probabilidad es cero.','Sur la diagonale, la probabilité est nulle.','On the diagonal the probability is zero.'],
nodiag:['En la diagonal puede haber probabilidad.','La probabilité peut être non nulle sur la diagonale.','The diagonal can carry probability.'],
none:['Mismo estado espacial: la función antisimétrica se anula en todas partes.','Même état spatial : la fonction antisymétrique est nulle partout.','Same spatial state: the antisymmetric function vanishes everywhere.'],
h3:['¿Y sin Pauli?','Et sans Pauli ?','And without Pauli?'],
p3:['Experimento mental con el valor de Z elegido arriba. Esquema no a escala.','Expérience de pensée avec le Z choisi plus haut. Schéma non à l’échelle.','Thought experiment using the Z chosen above. Schematic, not to scale.'],
with:['Con Pauli: capas','Avec Pauli : couches','With Pauli: shells'],without:['Sin Pauli: todo en 1s','Sans Pauli : tout en 1s','Without Pauli: all in 1s'],
h4:['Encuentra el estado imposible','Trouvez l’état impossible','Spot the impossible state'],q:['¿Qué (n, l, mₗ, mₛ) no puede existir?','Quel (n, l, mₗ, mₛ) ne peut pas exister ?','Which (n, l, mₗ, mₛ) cannot exist?'],
right:['Correcto: l debe ser menor que n.','Exact : l doit être inférieur à n.','Right: l must be smaller than n.'],wrong:['Ese sí es válido. Revisa los límites de l.','Celui-ci est valide. Vérifiez les limites de l.','That one is valid. Check the limits of l.'],
h5:['Dónde se nota','Où cela se voit','Where it shows'],t1:['Tabla periódica','Tableau périodique','Periodic table'],t2:['Sólidos','Solides','Solids'],t3:['Estrellas','Étoiles','Stars'],
a1:['Las capacidades s=2, p=6, d=10, f=14 dan forma a los bloques y a la química de valencia.','Les capacités s=2, p=6, d=10, f=14 façonnent les blocs et la chimie de valence.','Capacities s=2, p=6, d=10, f=14 shape the blocks and valence chemistry.'],
a2:['Al llenar bandas, la posición del nivel de Fermi distingue metales de semiconductores y aislantes.','Le remplissage des bandes et le niveau de Fermi distinguent métaux, semi-conducteurs et isolants.','Band filling and the Fermi level set metals apart from semiconductors and insulators.'],
a3:['La presión de degeneración de electrones sostiene las enanas blancas; en las estrellas de neutrones ayuda, junto a las fuerzas nucleares.','La pression de dégénérescence électronique soutient les naines blanches ; dans les étoiles à neutrons elle s’ajoute aux forces nucléaires.','Electron degeneracy pressure holds up white dwarfs; in neutron stars neutron degeneracy works alongside nuclear forces.'],
gt:['Guía para aprender y enseñar','Guide pour apprendre et enseigner','Guide for learning and teaching'],
gs:['Para el alumnado','Pour les élèves','For students'],gp:['Para el profesorado','Pour les enseignants','For teachers'],
s1:['¿Qué son los cuatro números cuánticos?','Que sont les quatre nombres quantiques ?','What are the four quantum numbers?'],
r1:['Son la «dirección» del electrón: n indica el nivel, l la forma del orbital (de 0 a n−1), mₗ su orientación (de −l a +l) y mₛ el espín (±½). Pauli impide que dos electrones de un átomo compartan los cuatro.','Ils forment l’« adresse » de l’électron : n le niveau, l la forme de l’orbitale (0 à n−1), mₗ son orientation (−l à +l) et mₛ le spin (±½). Pauli interdit que deux électrons d’un atome partagent les quatre.','They are the electron’s “address”: n is the level, l the orbital shape (0 to n−1), mₗ its orientation (−l to +l) and mₛ the spin (±½). Pauli forbids two electrons in an atom from sharing all four.'],
s2:['¿Por qué el litio no es 1s³?','Pourquoi le lithium n’est-il pas 1s³ ?','Why is lithium not 1s³?'],
r2:['En 1s solo existen dos estados: (1,0,0,+½) y (1,0,0,−½). El tercer electrón tiene que ir a 2s. Pruébalo arriba cargando Z = 2.','En 1s il n’existe que deux états : (1,0,0,+½) et (1,0,0,−½). Le troisième électron doit aller en 2s. Essayez avec Z = 2.','1s holds only two states: (1,0,0,+½) and (1,0,0,−½). The third electron must go to 2s. Try it above with Z = 2.'],
s3:['¿Qué significa antisimétrica?','Que signifie antisymétrique ?','What does antisymmetric mean?'],
r3:['Al intercambiar dos fermiones, la función de onda total cambia de signo. Si ambos tuvieran el mismo estado, Ψ = −Ψ, así que Ψ = 0: ese estado no existe.','En échangeant deux fermions, la fonction d’onde totale change de signe. S’ils avaient le même état, Ψ = −Ψ, donc Ψ = 0 : cet état n’existe pas.','Swapping two fermions flips the sign of the total wave function. If both had the same state, Ψ = −Ψ, so Ψ = 0: that state does not exist.'],
s4:['Guion para 50 minutos','Déroulé de 50 minutes','50-minute lesson plan'],
r4:['10 min: construir He y Li. 15 min: retos de carbono y oxígeno. 15 min: mapa de |Ψ|² con n₁ ≠ n₂ y n₁ = n₂. 10 min: debate con y sin Pauli usando Z = 19.','10 min : construire He et Li. 15 min : défis carbone et oxygène. 15 min : carte de |Ψ|² avec n₁ ≠ n₂ puis n₁ = n₂. 10 min : débat avec et sans Pauli, Z = 19.','10 min: build He and Li. 15 min: carbon and oxygen challenges. 15 min: |Ψ|² map with n₁ ≠ n₂ and n₁ = n₂. 10 min: discuss with and without Pauli using Z = 19.'],
s5:['Errores frecuentes','Erreurs fréquentes','Common misconceptions'],
r5:['Pauli no es una fuerza, sino una condición de simetría. Romper la regla de Hund da un estado excitado, no prohibido. Electrones con espines opuestos en singlete sí pueden coincidir en posición.','Pauli n’est pas une force mais une condition de symétrie. Enfreindre Hund donne un état excité, non interdit. Des électrons en singulet peuvent coïncider en position.','Pauli is not a force but a symmetry condition. Breaking Hund gives an excited state, not a forbidden one. Electrons in a singlet can share a position.'],
s6:['Preguntas de evaluación, con respuesta','Questions d’évaluation corrigées','Assessment questions with answers'],
r6:['¿Capacidad de una subcapa d? 10. ¿Puede existir (2,2,0,+½)? No, l < n. ¿Pueden dos fotones compartir estado? Sí, son bosones.','Capacité d’une sous-couche d ? 10. (2,2,0,+½) existe-t-il ? Non, l < n. Deux photons peuvent-ils partager un état ? Oui, ce sont des bosons.','Capacity of a d subshell? 10. Can (2,2,0,+½) exist? No, l < n. Can two photons share a state? Yes, they are bosons.'],
h6:['Fuentes','Sources','Sources']};
const P=Pauli,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let L=0,spin=1,list=P.build(8),mode=-1,goal=0,note=null;
const t=k=>T[k][L],frac=m=>m>0?'+½':'−½';
function atom(){
  const all=P.SUB.map(s=>{let h='';for(let m=-s.l;m<=s.l;m++){const a=list.filter(e=>e.k===s.k&&e.ml===m);
    h+=`<button class="box" data-k="${s.k}" data-ml="${m}" aria-label="${s.k} ${m}">${a.some(e=>e.ms>0)?'<span class="u">↑</span>':''}${a.some(e=>e.ms<0)?'<span class="d">↓</span>':''}</button>`}
    return `<span class="sub"><b>${s.k}</b>${h}</span>`});
  $('#boxes').innerHTML=all.join('');
  $('#tb').innerHTML=list.map((e,i)=>{const s=P.SUB.find(s=>s.k===e.k);return `<tr><td>${i+1} (${e.k})</td><td>${s.n}</td><td>${s.l}</td><td>${e.ml}</td><td>${frac(e.ms)}</td></tr>`}).join('');
  const h=P.hundBroken(list),g=P.isGround(list);
  let text=!g?t('excited'):h.length?t('hund')+' '+h.join(', '):t('ground')+' · Z = '+list.length;
  const won=goal===1?list.length===6&&g&&!h.length:goal===2&&list.length===8&&g&&h.length>0;
  if(won)text=t('win')+' '+text;
  $('#msg').textContent=note?t('blocked')+' '+note:text;$('#msg').className=note?'bad':'';
}
function map(){
  const c=$('#map').getContext('2d'),a=+$('#na').value,b=+$('#nb').value,N=100;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const v=Math.min(1,P.density(a,b,mode,(i+.5)/N,(j+.5)/N)/6);
    c.fillStyle=`hsl(${250-210*v} 85% ${7+62*Math.sqrt(v)}%)`;c.fillRect(i*3,297-j*3,3,3)}
  c.strokeStyle='#fff';c.setLineDash([5,5]);c.beginPath();c.moveTo(0,300);c.lineTo(300,0);c.stroke();
  $('#mapmsg').textContent=t(mode<0?(a===b?'none':'node'):'nodiag');
}
function orbit(time){
  [1,0].forEach(w=>{const c=$('#a'+w).getContext('2d'),count={};c.clearRect(0,0,300,300);
    list.forEach(e=>{const n=w?+e.k[0]:1;count[n]=(count[n]||0)+1});
    c.fillStyle='#ff5c8a';c.beginPath();c.arc(150,150,6,0,7);c.fill();
    for(const n in count){const r=w?n*27:Math.max(12,54/Math.sqrt(list.length));c.strokeStyle='#59639c';c.beginPath();c.arc(150,150,r,0,7);c.stroke();
      for(let i=0;i<count[n];i++){const q=i/count[n]*6.283+time/(1200*n);c.fillStyle=i%2?'#4fd1ff':'#ffb547';c.beginPath();c.arc(150+r*Math.cos(q),150+r*Math.sin(q),4,0,7);c.fill()}}});
}
function lang(){document.documentElement.lang=['es','fr','en'][L];$$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#qa').textContent='';atom();map()}
const pick=(sel,el)=>$$(sel).forEach(b=>b.classList.toggle('on',b===el));
$$('[data-s]').forEach(b=>b.onclick=()=>{spin=+b.dataset.s;pick('[data-s]',b)});
$$('[data-m]').forEach(b=>b.onclick=()=>{mode=+b.dataset.m;pick('[data-m]',b);map()});
$('#boxes').onclick=ev=>{const b=ev.target.closest('.box');if(!b)return;const k=b.dataset.k,ml=+b.dataset.ml;note=null;
  if(!spin){const i=list.map(e=>e.k===k&&e.ml===ml).lastIndexOf(true);if(i>=0)list.splice(i,1)}
  else{const e={k,ml,ms:spin},s=P.SUB.find(s=>s.k===k);if(P.clash(list,e))note=`(${s.n}, ${s.l}, ${ml}, ${frac(spin)})`;else if(list.length<54)list.push(e)}
  atom();$(`.box[data-k="${k}"][data-ml="${ml}"]`).focus()};
const reset=(l,g)=>{list=l;goal=g;note=null;atom()};
$('#load').onclick=()=>{const z=Math.max(0,Math.min(54,+$('#z').value|0));$('#z').value=z;reset(P.build(z),0)};
$('#clear').onclick=()=>reset([],0);$('#c1').onclick=()=>reset([],1);$('#c2').onclick=()=>reset([],2);
$$('#quiz button').forEach((b,i)=>b.onclick=()=>$('#qa').textContent=t(i===2?'right':'wrong'));
$('#lang').onchange=e=>{L=+e.target.value;lang()};
$('#theme').onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark'};
['na','nb'].forEach((id,i)=>{const s=$('#'+id);s.innerHTML=[1,2,3,4].map(n=>`<option>${n}</option>`).join('');s.value=i+1;s.onchange=map});
lang();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function loop(time){orbit(still?0:time);requestAnimationFrame(loop)})(0);
