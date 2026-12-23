// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-1-calculo-mental/lecciones/03-las-tablas-dificiles/ejercicios/ejercicios.html
// No editar a mano: corrige el prototipo y vuelve a importar.
/* eslint-disable */
import './estilos.css'
export const formato = 'receta'
export const APRUEBA = 9

export function crear(rnd) {

const ent=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const elige=arr=>arr[Math.floor(rnd()*arr.length)];
const sinCero=(a,b)=>{let n;do{n=ent(a,b);}while(n%10===0);return n;};
const $=n=>"$"+n;

/* Contar hacia arriba de b hasta a, en saltos que caen en números redondos */
function cuentaArriba(b,a){
  const pasos=[]; let x=b;
  const t10=Math.ceil(x/10)*10; if(t10>x&&t10<=a){pasos.push([x,t10]);x=t10;}
  const t100=Math.ceil(x/100)*100; if(t100>x&&t100<=a){pasos.push([x,t100]);x=t100;}
  if(a>x) pasos.push([x,a]);
  return pasos;
}
const txtSaltos=(p,pre="")=>p.map(([d,h])=>`de ${pre}${d} a ${pre}${h} son <b>${h-d}</b>`).join("; ")+`. Total: ${p.map(([d,h])=>h-d).join(" + ")} = <b>${p.reduce((s,[d,h])=>s+h-d,0)}</b>.`;

/* Sumar por partes (decenas y luego unidades) */
function txtPartes(a,b){
  const da=a-a%10, db=b-b%10, ua=a%10, ub=b%10;
  return `Decenas: ${da} + ${db} = <b>${da+db}</b>. Unidades: ${ua} + ${ub} = <b>${ua+ub}</b>. Junta: ${da+db} + ${ua+ub} = <b>${a+b}</b>.`;
}

/* ===== Generadores (banco.md) ===== */
const TIPOS = {
  A:"Por 3: el doble y una vez más", B:"Por 4: el doble del doble", C:"Por 6: por 5 y una vez más",
  D:"Por 8: doble, doble y doble", E:"Los 15 datos: elige tu truco", F:"Problema de la vida real",
  R2:"Repaso: lección 2", R1:"Repaso: sumar por partes"
};
function cuenta(tipo, txt, r, resp){ return {tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}; }
const por=(a,b)=>`${a} × ${b}`;
const enOrden=(n,k)=> rnd()<.5 ? por(n,k) : por(k,n);

/* El truco de cada tabla, con los números del ejercicio. Sin el resultado final, para poder reutilizarlo. */
function pasos(n,k){
  if (k===3)  return `El doble de ${n} es ${2*n}; y una vez más: ${2*n} + ${n} =`;
  if (k===4)  return `El doble de ${n} es ${2*n}; el doble otra vez:`;
  if (k===6)  return `${n} × 5 = ${5*n}; y una vez más: ${5*n} + ${n} =`;
  if (k===8)  return `Doble, doble y doble: ${n} → ${2*n} → ${4*n} →`;
  if (k===7)  return `Es el único que se memoriza. Si se te olvida: 7 × 5 = 35 y 7 × 2 = 14; 35 + 14 =`;
  // Tablas de la lección 2 (para el repaso)
  if (k===5)  return `${n} × 10 = ${n*10}; la mitad:`;
  if (k===9)  return `${n} − 1 = ${n-1}; de ${n-1} a 9 ${n===9?'falta':'faltan'} ${10-n}; junta las dos cifras:`;
}
const truco=(n,k,pre="")=>`${pasos(n,k)} <b>${pre}${n*k}</b>.`;
/* Para un dato de los 15, el truco que toca: la tabla más chica que tenga truco (3, 4, 6, 8); 7 × 7 aparte */
function trucoDe(a,b,pre=""){
  for (const k of [3,4,6,8]) if (a===k||b===k) return truco(a===k?b:a, k, pre);
  return truco(7,7,pre);
}
const QUINCE=[[3,3],[3,4],[3,6],[3,7],[3,8],[4,4],[4,6],[4,7],[4,8],[6,6],[6,7],[6,8],[7,7],[7,8],[8,8]];

function GA(){ const n=ent(3,9); return cuenta("A", enOrden(n,3), n*3, truco(n,3)); }
function GB(){ const n=ent(3,9); return cuenta("B", enOrden(n,4), n*4, truco(n,4)); }
function GC(){ const n=ent(3,9); return cuenta("C", enOrden(n,6), n*6, truco(n,6)); }
function GD(){ const n=ent(3,9); return cuenta("D", enOrden(n,8), n*8, truco(n,8)); }
function GE(){
  const [a,b]=elige(QUINCE);
  if (rnd()<.35 && a!==b){ // el factor que falta
    return {tipo:"E", html:`<p class="cuenta">? × ${b} = ${a*b}</p>`, r:a,
      resp:`Busca el número que por ${b} da ${a*b}. Prueba con el ${a}: ${trucoDe(a,b).replace(/<b>(\d+)<\/b>\.$/,"$1.")} Es el <b>${a}</b>.`}; }
  return cuenta("E", rnd()<.5?por(a,b):por(b,a), a*b, trucoDe(a,b));
}
const COSAS=["boletos","cafés","kilos de naranja","cuadernos","refrescos","tortas"];
function GF(){
  const [a,b]=elige(QUINCE.filter(([x,y])=>x!==y)), cosa=elige(COSAS);
  const [q,p]=rnd()<.5?[a,b]:[b,a];
  return {tipo:"F", ancho:true, r:q*p,
    html:`<p class="preg">Compras ${q} ${cosa} de <b>$${p}</b> cada uno. ¿Cuánto pagas?</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`,
    resp:`Es ${por(q,p)}. ${trucoDe(a,b,"$")}`};
}
/* Repaso de la lección 2 (por 5 y por 9) y de la lección 1 (sumar por partes) */
function R2(){ const k=elige([5,9]), n=ent(3,9); return cuenta("R2", enOrden(n,k), n*k, truco(n,k)); }
function R1(){ const a=sinCero(21,89), b=sinCero(21,89); return cuenta("R1", `${a} + ${b}`, a+b, txtPartes(a,b)); }


  const RECETA = [GA,GB,GB,GC,GC,GD,GE,GF,R2,R1]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
