const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),path=require('path');
function createMock(){
 const props={}, files=[], folders=[];
 const schema=JSON.parse(fs.readFileSync(path.join(__dirname,'../schema.json'),'utf8'));
 const signed=b=>Array.from(b,x=>x>127?x-256:x);
 let active='owner@example.test';
 const sheets={};
 function makeSheet(name,headers){
  const rows=[headers.slice()],formulas={};
  const sh={name,rows,formulas,
   getLastRow(){let n=rows.length;return n;},
   getMaxRows(){return sh.max||1000;},
   insertRowsAfter(a,n){sh.max=sh.getMaxRows()+n;},
   deleteRow(r){rows.splice(r-1,1);},
   setFrozenRows(){},
   getRange(r,c,nr=1,nc=1){
    if(typeof r==='string'){const m=/^([A-Z]+)(\d+)$/.exec(r);c=m[1].charCodeAt(0)-64;r=Number(m[2]);}
    const get=(i,j)=>rows[r-1+i]?.[c-1+j]??'';
    const set=(i,j,v)=>{while(rows.length<r+i)rows.push([]);while(rows[r-1+i].length<c+j)rows[r-1+i].push('');rows[r-1+i][c-1+j]=v;};
    return {
     getValue(){return get(0,0);},
     getValues(){return Array.from({length:nr},(_,i)=>Array.from({length:nc},(_,j)=>get(i,j)));},
     setValues(v){v.forEach((row,i)=>row.forEach((val,j)=>set(i,j,typeof val==='string'&&val.startsWith("'")?val.slice(1):val)));return this;},
     getFormula(){return formulas[r+','+c]||'';},
     setFormula(f){formulas[r+','+c]=f;return this;},
     copyTo(){return this;},
     clearContent(){for(let i=0;i<nr;i++)for(let j=0;j<nc;j++)set(i,j,'');return this;}
    };
   }
  };
  sheets[name]=sh;return sh;
 }
 for(const [n,h] of Object.entries(schema.headers))makeSheet(n,h);
 const master=[['Sub_Pos',...Array(6).fill('')],...schema.options.subKantor.map(s=>[s,'','','','','',''])];
 const ms=makeSheet('Master_Referensi',master[0]);ms.rows.push(...master.slice(1));
 const ds=makeSheet('Dashboard_Audit',['']);ds.rows[2]=['Parameter Bulan','2026-12'];
 const ss={getSheetByName:n=>sheets[n]||null,insertSheet:n=>makeSheet(n,['']),getOwner:()=>({getEmail:()=> 'owner@example.test'})};
 function iterator(a){let i=0;return {hasNext:()=>i<a.length,next:()=>a[i++]};}
 const ctx={
  console:{log(){},error(){}},Date,JSON,Math,
  PropertiesService:{getScriptProperties:()=>({
   getProperty:k=>Object.hasOwn(props,k)?props[k]:null,
   setProperty(k,v){props[k]=String(v);return this;},
   deleteProperty(k){delete props[k];}
  })},
  LockService:{getScriptLock:()=>({tryLock(){if(ctx.lockHeld)throw new Error('Nested lock');ctx.lockHeld=true;return true;},releaseLock(){ctx.lockHeld=false;}})},
  SpreadsheetApp:{openById:()=>ss,flush(){},CopyPasteType:{PASTE_FORMAT:'format',PASTE_DATA_VALIDATION:'validation'}},
  Session:{getActiveUser:()=>({getEmail:()=>active}),getEffectiveUser:()=>({getEmail:()=> 'owner@example.test'})},
  Utilities:{
   DigestAlgorithm:{SHA_256:'sha256'},Charset:{UTF_8:'UTF-8'},
   computeDigest:(a,v)=>signed(crypto.createHash('sha256').update(v).digest()),
   computeHmacSha256Signature:(v,k)=>signed(crypto.createHmac('sha256',k).update(v).digest()),
   getUuid:()=>crypto.randomUUID(),
   base64EncodeWebSafe:v=>Buffer.from(v).toString('base64url'),
   base64DecodeWebSafe:v=>Array.from(Buffer.from(v,'base64url')),
   base64Decode:v=>signed(Buffer.from(v,'base64')),
   newBlob:(bytes,mime,name)=>({bytes,mime,name,getDataAsString:()=>Buffer.from(bytes).toString('utf8')}),
   formatDate(d,tz,f){
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d).map(p=>[p.type,p.value]));
    return f.replace('yyyy',parts.year).replace('MM',parts.month).replace('dd',parts.day).replace('HH',parts.hour).replace('mm',parts.minute).replace('ss',parts.second);
   }
  },
  DriveApp:{
   Access:{ANYONE_WITH_LINK:'link'},Permission:{VIEW:'view'},
   getFoldersByName:n=>iterator(folders.filter(f=>f.name===n)),
   getFolderById:id=>{const f=folders.find(f=>f.id===id);if(!f)throw Error('missing');return f;},
   createFolder(name){
    const f={name,id:crypto.randomUUID(),getId(){return this.id;},isTrashed:()=>false,getOwner:()=>({getEmail:()=> 'owner@example.test'}),
     createFile(blob){const file={id:crypto.randomUUID(),blob,trashed:false,setSharing(a,b){this.sharing=[a,b];},getId(){return this.id;},setTrashed(v){this.trashed=v;}};files.push(file);return file;}};
    folders.push(f);return f;
   }
  },
  ContentService:{MimeType:{JSON:'json'},createTextOutput:s=>({s,setMimeType(){return this;},getContent(){return s;}})},
  HtmlService:{XFrameOptionsMode:{ALLOWALL:'all'},createHtmlOutputFromFile:()=>{const h={setTitle(){return h;},addMetaTag(){return h;},setXFrameOptionsMode(){return h;}};return h;}}
 };
 vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(process.env.BACKEND_SOURCE||path.join(__dirname,'../Code.gs'),'utf8'),ctx);
 const users=[['ops@example.test','SPV_OPS','111222'],['manager@example.test','MANAJER','333444']];
 props.ALLOWED_USERS_JSON=JSON.stringify(users.map(([email,role,pin])=>({email,role,name:role,salt:'salt-'+role,pinHash:ctx.pinHash_(pin,'salt-'+role)})));
 function call(action,payload={},token=''){
  return JSON.parse(ctx.doPost({postData:{contents:JSON.stringify({action,payload,token})}}).getContent());
 }
 function login(i=0){const r=call('login',{email:users[i][0],pin:users[i][2]});if(!r.ok)throw Error(r.error);return r.data.token;}
 return {ctx,props,sheets,files,folders,call,login,setActive(v){active=v;}};
}
module.exports={createMock};
