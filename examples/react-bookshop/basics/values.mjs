import assert from 'node:assert/strict';
const a=[1],b=a;b.push(2);const c=[...a,3];
assert.deepEqual(a,[1,2]);assert.deepEqual(c,[1,2,3]);assert.equal(a===b,true);assert.equal(a===c,false);
const lines=['A'];setTimeout(()=>{lines.push('T');assert.deepEqual(lines,['A','B','P','T']);console.log(lines.join(' → '));},0);
Promise.resolve().then(()=>lines.push('P'));lines.push('B');
console.log('参照とコピーの固定期待値: PASS');
