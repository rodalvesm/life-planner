import {due} from './recurring.mjs';
import {month} from './core.mjs';
export function migrate(s){s.version=2;for(const e of s.entries)if(e.type==='income'&&e.pending===undefined&&e.date>new Date().toLocaleDateString('sv-SE'))e.pending=true;s.closed??={};s.recurring??=[];s.goals??=[];s.transfers??=[];s.base??=300000;return s}
export function carryFor(s,m){return s.closed?.[month(m,-1)]?.carry||{}}
export function closeMonth(s,m,r){if(s.closed[m])throw Error('Mês já fechado');if(Object.keys(s.closed).some(k=>k>m))throw Error('Há fechamento posterior');if(Object.keys(s.closed).length && !s.closed[month(m,-1)])throw Error('Feche o mês anterior primeiro');if(r.available<0||r.rows.some(c=>c.balance<0))throw Error('Resolva os saldos negativos antes de fechar');const carry={};let extra=0;for(const c of r.rows){const b=Math.max(0,c.balance);carry[c.id]=c.carry?Math.min(b,c.reserve>0?c.reserve:Infinity):0;extra+=b-carry[c.id]}const result={carry,extra,summary:structuredClone(r)};s.closed[m]=result;return result}
export function cashBalance(s,m){let v=0;for(const e of s.entries){if(e.date.slice(0,7)>m)continue;if(e.type==='income'&&e.source==='Dinheiro físico'&&!e.pending&&e.date<=new Date().toLocaleDateString('sv-SE'))v+=e.amount;if(e.type==='expense'&&e.method==='Dinheiro')v-=e.amount;if(e.type==='cashdeposit')v-=e.amount}return v}
export const recurringDue=due;
