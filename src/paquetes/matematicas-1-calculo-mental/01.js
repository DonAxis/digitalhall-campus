// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-1-calculo-mental/lecciones/01-sumar-y-restar-de-cabeza/ejercicios/ejercicios.html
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
  A:"Decenas y centenas", B:"Sumar por partes", C:"Amigos del 100",
  D:"Redondear y ajustar", E:"Restar contando hacia arriba", F:"Problema de la vida real"
};
function cuenta(tipo, txt, r, resp){ return {tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}; }

function G1(){ // decenas o centenas
  const u = elige([10,100]);
  if (rnd()<.5){ const a=ent(1,9), b=ent(1,9); return cuenta("A", `${a*u} + ${b*u}`, (a+b)*u,
    `Tapa los ceros: ${a} + ${b} = ${a+b}. Regrésalos: <b>${(a+b)*u}</b>.`); }
  const a=ent(2,9), b=ent(1,a-1);
  return cuenta("A", `${a*u} − ${b*u}`, (a-b)*u, `Tapa los ceros: ${a} − ${b} = ${a-b}. Regrésalos: <b>${(a-b)*u}</b>.`);
}
function G2(){ const a=sinCero(21,89), b=sinCero(21,89); return cuenta("B", `${a} + ${b}`, a+b, txtPartes(a,b)); }
function G3(){
  const n=sinCero(11,89);
  return {tipo:"C", html:`<p class="preg">¿Cuánto le falta a <b>${n}</b> para llegar a 100?</p>`, r:100-n,
    resp:`Cuenta hacia arriba: ${txtSaltos(cuentaArriba(n,100))}`};
}
function G4(){
  const d=elige([1,2]); const b=ent(2,9)*10-d; // termina en 9 u 8
  const R=b+d;
  if (rnd()<.5){ const a=sinCero(21,89);
    return cuenta("D", `${a} + ${b}`, a+b, `Redondea: ${a} + ${R} = ${a+R}. Sumaste ${d} de más → quita ${d}: <b>${a+b}</b>.`); }
  const a=ent(R+1,R+70);
  return cuenta("D", `${a} − ${b}`, a-b, `Redondea: ${a} − ${R} = ${a-R}. Quitaste ${d} de más → regresa ${d}: <b>${a-b}</b>.`);
}
function G5(){
  const a=ent(1,9)*100; const b=sinCero(a-99,a-1);
  return cuenta("E", `${a} − ${b}`, a-b, `Cuenta hacia arriba desde ${b}: ${txtSaltos(cuentaArriba(b,a))}`);
}
const PRODUCTOS=[["tortillas (1 kg)",22,30],["un refresco",18,32],["pan dulce",12,25],["un café",25,55],["jabón",15,38],["huevo",35,59],["leche (1 L)",26,33],["una orden de tacos",45,95],["el pasaje",12,20],["un cuaderno",25,60],["plumas",12,30],["galletas",15,35],["papitas",16,28],["agua (1.5 L)",14,22],["fruta",20,60]];
function productos(n){ const ps=[]; while(ps.length<n){ const p=elige(PRODUCTOS); if(!ps.some(q=>q[0]===p[0])) ps.push([p[0], ent(p[1],p[2])]); } return ps; }
const lista=ps=>ps.map(([n,p],i)=>(i===ps.length-1?"y ":"")+`${n} de <b>${$(p)}</b>`).join(", ").replace(", y "," y ");
function G6a(){
  const ps=productos(3), [a,b,c]=ps.map(p=>p[1]), ab=a+b;
  return {tipo:"F", html:`<p class="preg">Compras ${lista(ps)}. ¿Cuánto pagas en total?</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`, r:a+b+c, ancho:true,
    resp:`Primero ${a} + ${b}: ${txtPartes(a,b)} Luego ${ab} + ${c}: ${txtPartes(ab,c)} Total: <b>${$(a+b+c)}</b>.`};
}
function G6b(){
  const ps=productos(2), t=ps[0][1]+ps[1][1];
  const billete=elige([50,100,200,500].filter(x=>x>t).slice(0,2)); // el billete más chico que alcanza o el siguiente
  return {tipo:"F", html:`<p class="preg">Compras ${lista(ps)}, y pagas con un billete de <b>${$(billete)}</b>. ¿Cuánto te deben de cambio?</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`, r:billete-t, ancho:true,
    resp:`Total: ${ps[0][1]} + ${ps[1][1]} = <b>${t}</b>. Cambio, contando hacia arriba: ${txtSaltos(cuentaArriba(t,billete))}`};
}


  const RECETA = [G1,G1,G2,G2,G3,G4,G4,G5,G6a,G6b]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
