// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-1-calculo-mental/lecciones/04-multiplicar-numeros-grandes/ejercicios/ejercicios.html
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
  A:"Por 10 y por 100", B:"Tapa los ceros", C:"Parte el número", D:"Redondea y ajusta",
  F:"Problema de la vida real", R3:"Repaso: lección 3", R1:"Repaso: sumar por partes"
};
function cuenta(tipo, txt, r, resp){ return {tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}; }
const por=(a,b)=>`${a} × ${b}`;
const enOrden=(n,k)=> rnd()<.5 ? por(n,k) : por(k,n);
const mil=n=>n.toLocaleString("en-US");   // 1,200 (la página acepta comas)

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


/* Estrategias de esta lección (sin el resultado final; truco4 agrega el <b>resultado</b>) */
function partes(n,k){ const d=n-n%10, u=n%10; return `${d} × ${k} = ${d*k}; ${u} × ${k} = ${u*k}; junta: ${d*k} + ${u*k} =`; }
function redondea(n,k){ const r=Math.ceil(n/10)*10, j=r-n;
  return `${n} está cerca de ${r}: ${r} × ${k} = ${mil(r*k)}; te pasaste ${j===1?"un":j} ${k}${j===1?"":` (${j} × ${k} = ${j*k})`}; ${mil(r*k)} − ${j*k} =`; }
const fin=(t,r,pre="")=>`${t} <b>${pre}${mil(r)}</b>.`;

function GA(){
  if (rnd()<.5){ const n=ent(12,98); return cuenta("A", enOrden(n,10), n*10, fin(`Por 10, agrégale un cero al ${n}:`, n*10)); }
  const n=elige([ent(2,9),ent(11,45)]); return cuenta("A", enOrden(n,100), n*100, fin(`Por 100, agrégale dos ceros al ${n}:`, n*100));
}
function GB(){
  const d=ent(2,9), k=ent(2,9);
  if (rnd()<.65){ const n=d*10; return cuenta("B", enOrden(n,k), n*k, fin(`Tapa el cero: ${d} × ${k} = ${d*k}; regrésalo:`, n*k)); }
  const n=d*100; return cuenta("B", enOrden(n,k), n*k, fin(`Tapa los dos ceros: ${d} × ${k} = ${d*k}; regrésalos:`, n*k));
}
function GC(){ let n; do{ n=ent(12,89); }while(n%10===0||n%10>=8); const k=ent(3,9);
  return cuenta("C", enOrden(n,k), n*k, fin(partes(n,k), n*k)); }
function GD(){ const n=ent(2,9)*10-elige([1,1,2]), k=ent(3,9);
  return cuenta("D", enOrden(n,k), n*k, fin(redondea(n,k), n*k)); }
const COSAS=[["boletos","uno"],["latas","una"],["cuadernos","uno"],["playeras","una"],["pasajes","uno"],["kilos de carne","uno"]];
function GF(){
  const q=ent(2,6), [cosa,uno]=elige(COSAS); let p; do{ p=ent(15,89); }while(p%10===0);
  const t = p%10>=8 ? redondea(p,q) : partes(p,q);
  return {tipo:"F", ancho:true, r:p*q,
    html:`<p class="preg">Compras ${q} ${cosa} de <b>$${p}</b> cada ${uno}. ¿Cuánto pagas?</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`,
    resp:`Es ${por(q,p)}. ${fin(t, p*q, "$")}`};
}
/* Repaso: un dato difícil de la lección 3 y sumar por partes de la lección 1 */
function R3(){ const [a,b]=elige(QUINCE); return cuenta("R3", rnd()<.5?por(a,b):por(b,a), a*b, trucoDe(a,b)); }
function R1(){ const a=sinCero(21,89), b=sinCero(21,89); return cuenta("R1", `${a} + ${b}`, a+b, txtPartes(a,b)); }


  const RECETA = [GA,GB,GC,GC,GC,GD,GD,GF,R3,R1]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
