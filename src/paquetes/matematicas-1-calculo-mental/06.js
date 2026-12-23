// GENERADO por scripts/importar-ejercicios.mjs desde
// cursos/matematicas-1-calculo-mental/lecciones/06-el-resultado-tiene-sentido/ejercicios/ejercicios.html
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
  A:"Estima antes de calcular", B:"¿Cuál tiene sentido?", C:"El orden de las operaciones", D:"La calculadora \"se equivocó\"",
  F:"Problema de la vida real", R5:"Repaso: lección 5", R4:"Repaso: lección 4"
};
function cuenta(tipo, txt, r, resp){ return {tipo, html:`<p class="cuenta">${txt} =</p>`, r, resp}; }
const por=(a,b)=>`${a} × ${b}`;
const entre=(a,b)=>`${a} ÷ ${b}`;
const mil=n=>n.toLocaleString("en-US");   // 1,200 (la página acepta comas)
const fin=(t,r,pre="")=>`${t} <b>${pre}${mil(r)}</b>.`;
const red10=n=>Math.round(n/10)*10;
/* Dos cifras que no terminen en 0 ni en 5 (para que redondear no sea ambiguo) */
const dosCifras=(a,b)=>{ let n; do{ n=ent(a,b); }while(n%10===0||n%10===5); return n; };
function partes(n,k){ const d=n-n%10, u=n%10; return `${d} × ${k} = ${mil(d*k)}; ${u} × ${k} = ${u*k}; junta: ${mil(d*k)} + ${u*k} =`; }

/* A. Estima: redondea cada número a la decena más cercana y multiplica */
function GA(){ const a=dosCifras(12,98), b=dosCifras(12,49), ra=red10(a), rb=red10(b);
  return {tipo:"A", r:ra*rb,
    html:`<p class="preg">Estima <b>${por(a,b)}</b>: redondea cada número a la decena más cercana y multiplica. ¿Cuánto da la estimación?</p>`,
    resp:fin(`${a} → ${ra}; ${b} → ${rb}. Tapa los ceros: ${ra/10} × ${rb/10} = ${ra*rb/100}; regresa los dos ceros:`, ra*rb) + ` (El exacto es ${mil(a*b)}: cae cerca.)`};
}
/* B. De tres resultados, solo uno tiene sentido (el exacto, el exacto ÷ 10 y el exacto × 10) */
function GB(){
  let txt, r, est;
  if (rnd()<.5){ const a=dosCifras(21,89), k=ent(3,9); r=a*k; txt=por(a,k); est=`${a} está cerca de ${red10(a)}: ${red10(a)} × ${k} = ${mil(red10(a)*k)}.`; }
  else { const k=ent(3,9), q=dosCifras(12,99); const n=q*k; r=q; txt=entre(mil(n),k); est=`Dividir da menos; ${mil(n)} ÷ ${k} anda cerca de ${mil(Math.round(n/k/10)*10)}.`; }
  const ops=[r, r*10, Math.round(r/10)]; const orden=[0,1,2].sort(()=>rnd()-.5);
  const letras="abc", lista=orden.map((o,i)=>`${letras[i]}) ${mil(ops[o])}`).join(" &nbsp; ");
  return {tipo:"B", r,
    html:`<p class="preg"><b>${txt}</b>. ¿Cuál de estos resultados tiene sentido? Escribe el número.</p><p class="preg">${lista}</p>`,
    resp:fin(`Estima: ${est} El único que queda cerca es`, r)};
}
/* C. Orden de las operaciones */
function GC(){ const v=rnd();
  if (v<.4){ const a=ent(2,20), b=ent(2,9), c=ent(2,9);
    return cuenta("C", `${a} + ${b} × ${c}`, a+b*c, fin(`Primero la multiplicación: ${b} × ${c} = ${b*c}; luego la suma: ${a} + ${b*c} =`, a+b*c)); }
  if (v<.7){ const a=ent(2,9), b=ent(2,9), c=ent(1,a*b-1);
    return cuenta("C", `${a} × ${b} − ${c}`, a*b-c, fin(`Primero la multiplicación: ${a} × ${b} = ${a*b}; luego la resta: ${a*b} − ${c} =`, a*b-c)); }
  const a=ent(2,9), b=ent(2,9), c=ent(2,9);
  return cuenta("C", `(${a} + ${b}) × ${c}`, (a+b)*c, fin(`Primero el paréntesis: ${a} + ${b} = ${a+b}; luego ${a+b} × ${c} =`, (a+b)*c));
}
/* D. Tecleaste un cero de más: la pantalla da 10 veces el resultado */
function GD(){ let a; do{ a=ent(12,89); }while(a%10===0||a%10>=8); const k=ent(3,9), mal=a*10*k;
  return {tipo:"D", r:a*k,
    html:`<p class="preg">Tecleaste <b>${por(a,k)}</b> y la pantalla dice <b>${mil(mal)}</b>. ¿Cuál es el resultado correcto?</p>`,
    resp:`Estima: ${red10(a)} × ${k} = ${mil(red10(a)*k)}. ${mil(mal)} es 10 veces más: tecleaste ${a*10} en lugar de ${a}. ${fin(partes(a,k), a*k)}`};
}
/* F. El ticket: precio que termina en 8 o 9 (redondea y ajusta) + otro precio */
function GF(){ const p1=elige([18,19,28,29,38,39,48,49,58,59]), q1=ent(2,4), p2=ent(11,25), q2=ent(2,3);
  const r1=red10(p1), j=r1-p1, tot=p1*q1+p2*q2;
  return {tipo:"F", ancho:true, r:tot,
    html:`<p class="preg">Compras ${q1} cosas de <b>$${p1}</b> y ${q2} de <b>$${p2}</b>. ¿Cuánto pagas en total? (Estima primero para revisar.)</p><div class="fila">$ <input class="num" inputmode="numeric" aria-label="Respuesta"></div>`,
    resp:`Estima: ${q1} × ${r1} + ${q2} × ${p2} ≈ ${q1*r1+q2*p2}. Exacto: ${q1} × ${p1} = ${q1*r1} − ${j*q1} = ${q1*p1}; ${q2} × ${p2} = ${q2*p2}; total: ${q1*p1} + ${q2*p2} = <b>$${tot}</b>.`};
}
/* Repasos: la tabla al revés (lección 5) y partir el número (lección 4) */
function R5(){ const q=ent(2,9), k=ent(3,9); return cuenta("R5", entre(q*k,k), q, `¿${k} por cuánto da ${q*k}? ${k} × ${q} = ${q*k}. Es <b>${q}</b>.`); }
function R4(){ let n; do{ n=ent(12,89); }while(n%10===0||n%10>=8); const k=ent(3,9);
  return cuenta("R4", rnd()<.5?por(n,k):por(k,n), n*k, fin(partes(n,k), n*k)); }


  const RECETA = [GA,GA,GB,GB,GC,GC,GF,GD,R5,R4]
  return { TIPOS, RECETA, correcta: typeof correcta === 'function' ? correcta : null, fmt: typeof fmt === 'function' ? fmt : null }
}
