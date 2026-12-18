(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const canvas = $('game');
  const mobile = /Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && (matchMedia('(pointer: coarse)').matches || /Macintosh/.test(navigator.userAgent)));
  const wechat = /MicroMessenger/i.test(navigator.userAgent);
  const metrics = [Number(mobile), 0, 0, 0, 0, 0];
  let game, started = false, failed = false, tier = 0;
  const suspend = () => {
    if (game && mobile && !failed) game.SendMessage('Imperial Bastion Trial', 'SuspendMobilePlay');
  };
  const resize = () => {
    const {width:w,height:h} = $('field').getBoundingClientRect();
    if (w < 1 || h < 1) return;
    const portrait = mobile && h > w;
    if (portrait && !metrics[1]) suspend();
    metrics[1] = Number(portrait);
    $('rotate').hidden = !portrait;
    const safe = getComputedStyle($('insets'));
    const inset = (value,span) => Math.round(10000 * (parseFloat(value)||0) / span);
    metrics[2] = inset(safe.paddingLeft,w);
    metrics[3] = inset(safe.paddingBottom,h);
    metrics[4] = inset(safe.paddingRight,w);
    metrics[5] = inset(safe.paddingTop,h);
    if (portrait) return;
    const maxPixels = mobile ? 1350000 : 2600000;
    const scale = Math.min(window.devicePixelRatio || 1,Math.sqrt(maxPixels/(w*h))) * [1,.84,.70][tier];
    const width = Math.round(w*scale), height = Math.round(h*scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (!started) start();
  };
  window.AshPage = { screen: metrics, quality(level) {tier = level; requestAnimationFrame(resize);} };
  function fail(message, error) {
    if (failed) return;
    failed = true;
    console.error(message,error);
    $('loading').hidden = true;
    $('error').hidden = false;
    $('reason').textContent = message;
    $('advice').textContent = wechat ? '点微信右上角「…」，选择在浏览器中打开。也可以复制下方地址，使用 Safari 或 Chrome 访问。' :
      '请检查网络，关闭其他占用内存的页面，使用新版 Safari 或 Chrome 再试。';
    $('address').href = $('address').textContent = location.href;
  }
  $('retry').onclick = () => location.reload();
  $('wechat').hidden = !wechat;
  if (!mobile) $('tip').textContent = 'WASD 或方向键移动，空格暂停';
  const {partSize,assets,cdnBase} = {"partSize":524288,"assets":[{"file":"data.unityweb","size":19247912,"hash":"B22FAC6B2F0A26E8EB08C315091A3A15C3C61E766CB81A1B69323611D69D4FAB","parts":["eSKWnBSMHKb9rc5Pk1KXWTv7w4eg8BQQidERfPNbt/0=","L7SJPSqmsQfIq3Cb1wrXY8GF9QsCJhwSUbSMqdvsYDY=","NY9zl3TWzgibEN9w2B2LjK7l4lYtwWjWAjXidNW4skI=","NODe26RwdIgJpWoy4E1uOwsC44B4LGXKrW20tcFkxXU=","PhqZ2QcFgB+qWJk8RdnjSVt8EhjZ0+xXVmWHEqfeKxs=","9z6aZnS19Mk921QkA5fVAYCm/fQEYcmvGWpWrMILgss=","KZIw+OZVrHK3T2cMa7vcwyZP1agdv6Al+1bkmc6IQ9g=","QZFGLBhcstWGsyKjfFN9hcXaYerJR433HDpSqhtMDkc=","WhHzNeBH/R7E9477z8FNUPcs7BpGEL8fhLlub3pND+I=","xJotQ2/SDjuz6yLlbxQOaKgYH1kLxOPQBHr/p1BhPT8=","0j1xTr1YTHv6nodsYSkBoBgzpUIjgIFOFF84zE32a38=","Q0D75HrEr79bJmrb2JpD/WB8sPyX+vASurXNpPKZwj4=","E+VelNC3DiqRZEN2UymjnaOcHeb6j+6yjdXx6wwIIEQ=","IkmAxb+4Yrg6chEZ3PIWrRZpyfphNupDl38vkClmFYA=","kPIevTLeFBs/WlPJu4hQAWq/vnn88H4TrWiaiEbkrEc=","s5nyXG7xkGqB6Zaw1rKcCiK8VIpDkL1wiC+AY4NoTwk=","ewSFzYXHS0y2YwkOpm7crq1QqQc2duv4IpGOHq7vkRc=","fDvE7ysMhT9VI2ACTuZY5qhGru0pVtFFJvBm0hRQ8vY=","SsRU5Xx/+6hHH8WcnTcKFG4xqQhv0hNKo4SrQH15Fyw=","goHHiUe/KZBNJi/Tm/E5V6BqWgj8ID6EtbtExzFLwkw=","Vfs6/GCCNG4sCnbrop2vG05qW4t70P2PGqo68QEHjCM=","40YSrKS2qaZAxGte3f7BLdA9b/P8/Kf9zOX/PR2tWXk=","XJu7POWiLRCRE6FEE5nCy3Bc8Ll9QfSqjd/JzDV8FEo=","Zdr/KY6vKre+/WFzSGAaezWHXHVK+mXBiy1g1sTkiO0=","bARstFxBGsdwXcJP7lommh/IMBOGDDBUXn1oDUjpm9I=","Lu7FDet+2Lk5iUIyjk1FkJZbR0e+GQPsJGwrBa+q7vU=","3Buh+CUJ1h9g5P6uMs67pHhlesDoY0HrlKqThBycVmA=","AHuSSKZPHtH0dMAV2fdQmaK9CKiChXB1X/HF8blp3+w=","ilJeVglVoPqRFiAkPgVichaAvMh/in/rXCyk9jVlUec=","uZqhazpMPNOAp6g+MmgQRHB57hVAE0XIZNaDitxnGAQ=","Ddyk74iy8uL8fQMRvtL6Cn8UPhb5IvXeY/7tCfJpyjM=","HGwiZOS7g2SjQasbgk2sgOYmI4aEbeNhDAxGhFyzmHM=","P7Bop+A0tPIWMe/Xeo/QYmwzpniKqWYsZ47ac0hqVAU=","+p01DWycbNN6GI1lFAcJVIOIZGyXDXqsZCd6NQRMlY8=","poOO+q0/ctJh7dcWNp8B8RcJkqYmSlsccOO3K78Bx1Y=","y/CSkM7erSI02q9sgsalC5XCYcZMhRLKHai52pyL9Nw=","Vo/HQvw+xJGQfaa9cxVhUzHi7KRdFMzzgM/H8q/HqUs="]},{"file":"wasm.unityweb","size":3195079,"hash":"BFE39C2370957E824ABE3509C55AA7F648EDFDAD03165472E6774123C0D19D4C","parts":["I+vDTUj9fvaeElGqtiS5gH7+n0SOGlxPynXaQ2V52p4=","xIIkkj675fa+ajoQeTWfLBlkxdC1KLYmIgKROdn720Y=","WXSKXsDf/lgKoXlrBZoL5DRQ7iNDa7eagmTQszYAAGI=","pCv0o63BQclevQVn9MeM1V2nzxmNhe06YRYdC0aifsI=","T0swqLO2OmeGhHN768pMef6XeDQ9Vlv7M1YIBeRLzLs=","iDf+juNI4I3eYuyz0tMVG52tBC1PKA2Fci4R8Hetntw=","fPmxrbr39zRx6D9G3SNoiqlKUtnuJTR7XVN986atX1o="]}],"cdnBase":"https://cdn.jsdelivr.net/gh/starbird590/ash-survivors-play@ce61abbf5d7e289512fa8572318ec0dfb01e9ef9/Build/AshWeb."};
  // A slow connection should not cost an entire download when a single
  // transfer stalls. Use HTTP range requests on Pages, where ranges are
  // supported. Local static servers can use the standard Unity downloader.
  async function loadParts(path) {
    const total=assets.reduce((sum,asset)=>sum+asset.size,0);
    const results=assets.map(()=>[]), jobs=[], active=new Set();
    // Keep the script loader on the original site. Only accept CDN slices
    // whose SHA-256 matches the manifest shipped by that site.
    const useCDN=assets.map(()=>Boolean(cdnBase && window.crypto?.subtle));
    const prefix='ash-player:'+new URL('.',location.href).pathname+':';
    const cacheNames=assets.map(asset=>prefix+asset.file+':'+asset.hash);
    let done=0, partial=0, networkBytes=0, stopped=false;
    const samples=[{time:performance.now(),bytes:0}];
    function progress() {
      const now=performance.now();
      while(samples.length>1 && now-samples[1].time>=3000)samples.shift();
      const speed=(networkBytes-samples[0].bytes)*1000/Math.max(1,now-samples[0].time);
      samples.push({time:now,bytes:networkBytes});
      const rate=speed>=1048576?(speed/1048576).toFixed(1)+' MB/s':Math.round(speed/1024)+' KB/s';
      $('fill').style.width=((done+partial)/total*90)+'%';
      $('status').textContent='正在加载资源  '+((done+partial)/1048576).toFixed(1)+' / '+(total/1048576).toFixed(1)+' MB'+
        (networkBytes?'  ·  '+rate:'');
    }
    const stores=await Promise.all(cacheNames.map(async name=>{
      try{return await caches.open(name);}catch(_){return null;}
    }));
    for (const [a,asset] of assets.entries()) {
      for(let i=0,start=0;start<asset.size;i++,start+=partSize)
        jobs.push({a,i,start,end:Math.min(start+partSize,asset.size)-1});
    }
    async function valid(blob,job) {
      const {a,i,start,end}=job;
      if(blob.size!==end-start+1)return false;
      // A deployment can switch files between two HTTP ranges. Check each
      // slice before storing or reusing it, even when both sizes are equal.
      if(!window.crypto?.subtle)return true;
      const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
      return btoa(String.fromCharCode(...new Uint8Array(hash)))===assets[a].parts[i];
    }
    async function request(job) {
      const {a,i,start,end} = job;
      const url=path(assets[a].file), key=url+'&part='+i;
      if (stores[a]) {
        try {
          const entry = await stores[a].match(key);
          if (entry) {
            const part = await entry.blob();
            if (await valid(part,job)) return part;
          }
        } catch (_) { stores[a]=null; }
      }
      // One optional mirror request, then the full retry budget on Pages.
      for (let attempt=useCDN[a]?-1:0;attempt<4&&!stopped;attempt++) {
        const mirror=attempt<0;
        const controller=new AbortController();
        active.add(controller);
        // Only interrupt an idle transfer. A slow but flowing connection
        // may need longer than a minute to finish one part.
        let received=0, timer;
        const resetTimer=()=>{
          clearTimeout(timer);
          timer=setTimeout(()=>controller.abort(),mirror?9000:90000);
        };
        resetTimer();
        try {
          // CacheStorage keeps complete slices. Skip the browser HTTP cache's
          // single-writer lock so independent byte ranges can load in parallel.
          const r=await fetch(mirror?cdnBase+assets[a].file:url,{
            cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
            headers:{Range:'bytes='+start+'-'+end},signal:controller.signal
          });
          if(r.status!==206 || r.headers.get('Content-Range')!=='bytes '+start+'-'+end+'/'+assets[a].size){
            controller.abort();
            if (!mirror && r.status===200) return null;
            throw Error('Range HTTP '+r.status);
          }
          let blob;
          if (r.body?.getReader) {
            const reader=r.body.getReader(), buffers=[];
            for (;;) {
              const chunk=await reader.read();
              if (chunk.done) break;
              resetTimer();
              received+=chunk.value.byteLength;
              partial+=chunk.value.byteLength;
              networkBytes+=chunk.value.byteLength;
              buffers.push(chunk.value);
            }
            blob=new Blob(buffers);
          } else {
            blob=await r.blob();
            networkBytes+=blob.size;
          }
          if(!await valid(blob,job))throw Error('Invalid range for '+assets[a].file);
          if(stores[a]) try{await stores[a].put(key,new Response(blob));}catch(_){stores[a]=null;}
          return blob;
        }catch(err){
          if(stopped)return null;
          if(mirror){useCDN[a]=false;continue;}
          if(attempt===3)throw err;
          await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
        }finally{clearTimeout(timer);partial-=received;active.delete(controller);}
      }
    }
    async function worker() {
      while (jobs.length&&!stopped) {
        const job=jobs.shift(), part=await request(job);
        if(!part){stop();return;}
        results[job.a][job.i]=part;
        done+=part.size;
      }
    }
    function stop(){
      stopped=true;
      for(const controller of active)controller.abort();
    }
    const connection=navigator.connection;
    const workers=connection?.saveData || /2g/.test(connection?.effectiveType)?3:6;
    progress();
    const timer=setInterval(progress,350);
    try { await Promise.all(Array.from({length:workers},worker)); }
    catch(error){stop();throw error;}
    finally{clearInterval(timer);}
    if(stopped)return null;
    progress();
    // Keep resumable slices until the replacement download has succeeded.
    // Older releases used a single 30-hex-digit cache for the whole game.
    try {
      const old=(await caches.keys()).filter(name=>
        (name.startsWith(prefix)&&!cacheNames.includes(name)) || /^ash-player-[0-9a-f]{30}$/i.test(name));
      await Promise.all(old.map(name=>caches.delete(name)));
    } catch (_) { /* Embedded browsers may disable storage. */ }
    return results.map(parts=>URL.createObjectURL(new Blob(parts,{type:'application/octet-stream'})));
  }
  function start() {
    started = true;
    if (!window.WebAssembly || !document.createElement('canvas').getContext('webgl2')) {
      fail('当前浏览器不支持游戏所需的图形功能');
      return;
    }
    const path = file => 'Build/AshWeb.'+file+'?v='+(assets.find(asset=>asset.file===file)?.hash || 'A2DBE4EF419431DC2318CD4F82F12A');
    const loader = document.createElement('script');
    loader.src = path('loader.js');
    loader.onerror = () => fail('无法加载游戏，请检查网络');
    loader.onload = async () => {
      let downloads;
      try {
        if(location.hostname.endsWith('.github.io')) downloads=await loadParts(path);
        game = await createUnityInstance(canvas, {
          dataUrl:downloads?.[0]||path('data.unityweb'), frameworkUrl:path('framework.js.unityweb'), codeUrl:downloads?.[1]||path('wasm.unityweb'),
          streamingAssetsUrl:'StreamingAssets',companyName:'Ash Trial',productName:'Imperial Bastion Trial',
          productVersion:'A2DBE4EF419431DC2318CD4F82F12A',matchWebGLToCanvasSize:false,autoSyncPersistentDataPath:false,
          showBanner:(text,type) => type==='error' ? fail('浏览器无法初始化游戏',text) : console.warn(text)
        }, progress => {
          const pct = Math.floor(downloads ? 90+10*progress : progress*100);
          $('fill').style.width = pct+'%';
          $('status').textContent = pct>=90 ? '正在部署战场  '+pct+'%' : '正在加载资源  '+pct+'%';
        });
        resize();
        if (metrics[1] || document.hidden) suspend();
        $('loading').hidden = true;
      } catch(error) { fail('战场加载未完成',error); }
      finally{downloads?.forEach(url=>URL.revokeObjectURL(url));}
    };
    document.body.appendChild(loader);
  }
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('webglcontextlost', () => fail('浏览器已释放图形资源'));
  document.addEventListener('visibilitychange', () => document.hidden ? suspend() : resize());
  window.addEventListener('pagehide',suspend);
  window.addEventListener('blur',suspend);
  window.addEventListener('pageshow',resize);
  window.addEventListener('resize',resize);
  window.visualViewport?.addEventListener('resize',resize);
  resize();
})();
