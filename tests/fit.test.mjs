import test from 'node:test';import assert from 'node:assert/strict';import {products,recommend,chart} from '../public/fit.js';
test('pecho corporal más holgura selecciona la talla prevista',()=>{assert.equal(recommend(products[0],98).size,'M');});
test('preferencia holgada puede recomendar una talla mayor',()=>{assert.equal(recommend(products[0],96,'regular').size,'M');assert.equal(recommend(products[0],96,'relaxed').size,'L');});
test('fuera del rango solicita asesoría',()=>{assert.equal(recommend(products[0],150).status,'outside');assert.equal(recommend(products[0],50).status,'outside');});
test('datos inválidos no generan una talla',()=>{for(const value of [NaN,Infinity,0,-10,181])assert.equal(recommend(products[0],value).status,'invalid');});
test('empate señala alternativa y favorece mayor contorno',()=>{const r=recommend(products[0],94);assert.equal(r.close,true);assert.equal(r.size,'M');assert.equal(r.alternative,'S');});
test('tablas crecen por talla para todas las prendas',()=>{for(const p of products){const rows=chart(p);assert.equal(rows.length,5);assert.ok(rows.every((r,i)=>!i||r.chest>rows[i-1].chest));}});
