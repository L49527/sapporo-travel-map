const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const food=fs.readFileSync(path.join(root,'js/food-guide.js'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
function parse(prefix){const at=food.indexOf(prefix);assert.ok(at>=0,prefix);return JSON.parse(food.slice(at+prefix.length,food.indexOf(';',at+prefix.length)));}
test('Shikotsu Memere lakeside sweets has been removed after route finalization',()=>{
 const photos=parse('const USER_RESTAURANT_PHOTOS=');
 const dining=fs.readFileSync(path.join(root,'js/dining-catalog.js'),'utf8');
 assert.doesNotMatch(dining,/"sweetShikotsuMemere":/);
 assert.equal(photos['sweetShikotsuMemere'],undefined);
 assert.ok(!sw.includes('./assets/photos/restaurants/メメール・支笏湖義式冰淇淋.webp'));
});
test('Meal groups fold only after three cards',()=>{
 assert.ok(food.includes('const FEATURED={breakfast:3,lunch:3,dinner:3,sweets:3,latenight:3,gifts:3};'));
 assert.match(food,/mealGrids\[meal\]\.innerHTML=\(expanded\[meal\]\?options:options\.slice\(0,limit\)\)/);
 assert.match(food,/btn\.hidden=!remainder/);
});
