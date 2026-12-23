// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-1-calculo-mental/lecciones/02-las-tablas-no-son-100-datos/ejercicios/ejercicios.html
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
  A:"Por 1 y por 10", B:"Por 2: el doble", C:"Por 5: la mitad de por 10", D:"Por 9: resta 1 y completa el 9",
  E:"El orden no importa", F:"Problema de la vida real", R1:"Repaso: sumar por partes", R2:"Repaso: contar hacia arriba"
};
function cuenta(tipo, txt, r, resp){ return {tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}; }
const por=(a,b)=>`${a} × ${b}`;
const enOrden=(n,k)=> rnd()<.5 ? por(n,k) : por(k,n);

/* El truco de cada tabla fácil, con los números del ejercicio. Sin el resultado final, para poder reutilizarlo. */
function pasos(n,k){
  if (k===1)  return `Por 1, el ${n} queda igual:`;
  if (k===10) return `Por 10, agrégale un cero al ${n}:`;
  if (k===2)  return `El doble: ${n} + ${n} =`;
  if (k===5)  return `${n} × 10 = ${n*10}; la mitad:`;
  if (k===9)  return `${n} − 1 = ${n-1}; de ${n-1} a 9 ${n===9?'falta':'faltan'} ${10-n}; junta las dos cifras:`;
}
const truco=(n,k,pre="")=>`${pasos(n,k)} <b>${pre}${n*k}</b>.`;

function GA(){ const k=rnd()<.3?1:10, n=ent(2,9); return cuenta("A", enOrden(n,k), n*k, truco(n,k)); }
function GB(){ const n=ent(3,9); return cuenta("B", enOrden(n,2), n*2, truco(n,2)); }
function GC(){ const n=ent(3,9); return cuenta("C", enOrden(n,5), n*5, truco(n,5)); }
function GD(){ const n=ent(2,9); return cuenta("D", enOrden(n,9), n*9, truco(n,9)); }
function GE(){
  if (rnd()<.4){ let a=ent(3,9), b=ent(3,9); while(b===a) b=ent(3,9);
    return {tipo:"E", html:`<p class="preg">Si ${por(a,b)} = ${a*b}, ¿cuánto es ${por(b,a)}?</p>`, r:a*b,
      resp:`El orden no importa: ${b} filas de ${a} son los mismos cuadritos que ${a} filas de ${b}: <b>${a*b}</b>.`}; }
  const k=elige([2,5,10]), n=ent(2,9);
  return {tipo:"E", html:`<p class="cuenta">? × ${k} = ${n*k}</p>`, r:n,
    resp:`Busca el número que por ${k} da ${n*k}. Prueba con el ${n}: ${pasos(n,k)} ${n*k}. Es el <b>${n}</b>.`};
}
const COSAS=["dulces","chicles","panes","tacos","stickers","limones"];
function GF(){
  // Una de las dos cantidades es 2, 5, 9 o 10 (las tablas de esta lección)
  const k=elige([2,5,9,10]), cosa=elige(COSAS), n=ent(3,9);
  const enCantidad=rnd()<.5, q=enCantidad?k:n, p=enCantidad?n:k;
  return {tipo:"F", ancho:true, r:q*p,
    html:`<p class="preg">Compras ${q} ${cosa} de <b>$${p}</b> cada uno. ¿Cuánto pagas?</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`,
    resp:`Es ${por(q,p)}. ${truco(n,k,"$")}`};
}
/* Repaso de la lección 1 */
function R1(){ const a=sinCero(21,89), b=sinCero(21,89); return cuenta("R1", `${a} + ${b}`, a+b, txtPartes(a,b)); }
function R2(){ const a=ent(1,9)*100; const b=sinCero(a-99,a-1);
  return cuenta("R2", `${a} − ${b}`, a-b, `Cuenta hacia arriba desde ${b}: ${txtSaltos(cuentaArriba(b,a))}`); }


  const RECETA = [GA,GB,GC,GC,GD,GD,GE,GF,R1,R2]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
