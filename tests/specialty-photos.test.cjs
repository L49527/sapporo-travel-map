const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const food=fs.readFileSync(path.join(root,'js/food-guide.js'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');

function parse(prefix){
 const at=food.indexOf(prefix);
 assert.ok(at>=0,'missing '+prefix);
 return JSON.parse(food.slice(at+prefix.length,food.indexOf(';',at+prefix.length)));
}

test('supplied specialty photos map to the intended products and are precached',()=>{
 // 原檔已歸檔；s12 使用使用者指定的現有照片。
 const photos=parse('const USER_SPECIALTY_PHOTOS=');
 const expected={
  s8:'bieiCornBread.webp',
  s9:'薯條三兄弟.webp',
  s11:'furanoLavenderCandle.webp',
  s12:'farmTomitaSouvenirs.webp',
  s13:'北海道哈密瓜果凍.webp',
  s14:'神宮の梅.webp',
  'gx-furano':'furanoLavenderOil.jpg',
  'gx-toya-wakasaimo':'wakasaimoToya.jpg',
  'gx-niseko-milk':'nisekoMilkKobo.jpg'
 };
 assert.deepEqual(photos,expected);
 for(const [id,file] of Object.entries(expected)){
  const folder=id==='s12'?'restaurants':'specialties';
  const target=path.join(root,'assets/photos',folder,file);
  assert.ok(fs.statSync(target).size>10000,file+' missing or too small');
  assert.ok(sw.includes('./assets/photos/'+folder+'/'+file),file+' not precached');
 }
 assert.match(food,/suppliedSpecialtyPhotoMarkup\(p\)/);
 assert.match(food,/data-specialty-photo/);
});

