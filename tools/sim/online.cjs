// the short online check for every build: two real copies of the game over a bad line, one boss together, then a fight
const {spawnSync}=require('child_process'),path=require('path');let bad=0;
const Q=process.argv[2]==='quick';for(const a of [['boss.cjs','vey','80','300000'],['boss.cjs','bram','80'],['gate.cjs'],['wear.cjs'],['c.cjs','vey'],['v.cjs','2','160','60','.08']].filter(a=>!Q||/^(c|v)\./.test(a[0]))){const r=spawnSync(process.execPath,[path.join(__dirname,a[0]),...a.slice(1)],{encoding:'utf8',env:{...process.env,N:'1800'},timeout:400000});const o=r.stdout||'',ok=r.status===0&&/errs: none/.test(o)&&!/errs: \{/.test(o);console.log(a.join(' '),ok?'ok':'FAILED\n'+o.slice(-1500)+(r.stderr||'').slice(-800));if(!ok)bad=1}
process.exit(bad);
