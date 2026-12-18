(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const canvas = $('game');
  const mobile = ashMobile;
  const wechat = /MicroMessenger/i.test(navigator.userAgent);
  const metrics = [Number(mobile), 0, 0, 0, 0, 0];
  let game, started = false, failed = false, tier = 0;
  const suspend = () => {
    if (game && mobile && !failed) game.SendMessage('Imperial Bastion Trial', 'SuspendMobilePlay');
  };
  const resize = () => {
    // The browser may stay in portrait. Keep Unity's coordinate space in
    // landscape and let the page rotate the entire playfield, including UI.
    const bounds=document.body.getBoundingClientRect(), field=$('field');
    if(bounds.width<1||bounds.height<1)return;
    const turned=mobile && bounds.height>bounds.width;
    field.classList.toggle('turned',turned);
    const w=turned?bounds.height:bounds.width, h=turned?bounds.width:bounds.height;
    metrics[1]=Number(turned);
    const safe=getComputedStyle($('insets'));
    const physical=[safe.paddingLeft,safe.paddingBottom,safe.paddingRight,safe.paddingTop];
    const edges=turned?[physical[3],physical[0],physical[1],physical[2]]:physical;
    ['left','bottom','right','top'].forEach((edge,i)=>{
      field.style.setProperty('--'+edge,edges[i]);
      metrics[2+i]=Math.round(10000*(parseFloat(edges[i])||0)/(i%2?h:w));
    });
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
  const {partSize,assets,cdnBase} = {"partSize":524288,"assets":[{"file":"data.unityweb","size":19243845,"hash":"1E6D83700CF675470886577BE20D38CB8777AE7B5CABB9D39106C9CE618EE0F0","parts":["Vs839flr+N2yBYpRk8nKS9rdAACWDmtoRMGClsEnYtM=","m7GKHmod4BUHNm3QwYnv5i8X7rBbzsZXCxYTiRU6VVI=","6GfmUUa2djK7rRqlfI0YT+Xje23Io/0o/JKcmSwQlTg=","G0ium6zX+oiJId0GDF/hEXEObGZD9YVW9y8kmyJ7I/E=","1Qdx1F8nUWyEjz6noUMKZnOsunW4eB4GlA3J/LemJck=","G0FMaM/V8jbxQNELPu6mBopjQMt+dfnBsdgkmZal19o=","10aAOKe9Gkl2CpyTAwu2xqw5zg5EkkvDKI4dYvJ7U1Q=","LJklI2tgFAaHXUDyA/Sa6nT96djpB4MF0twJyclzGLc=","LyVlv5IEp3E0n+zBxfPJaGzBbJGCqWa4qShJcEXvw2k=","33GXihabrhWBo7l2zPSFliTVtia+lIVifk3V/T5BeZQ=","cltgQ+c7Yk0FMjbTTpZ4UkDgSsqb86J0mYI3akQS2cY=","qhifqjxQ3Tv8YuBFrpUG3rBjGxBvsLham5UxiHyd+u8=","dfX9lJl2pzSKw5d38Vvnk14/gUtu9XueL9a31uCiMk0=","em05kLy2cIBnPnVnouh+OSKnmFm3f7ypF00CUPWcWY8=","nRjLZimXoGavvZMKRgJ2xXCVXoPj6HChFo/aA6GARgw=","5Cbx/toaz0rRxIiN2PiPP+xYAdYlfJF9KZi/ltx1ykI=","vE10zAwANIzPlIL4h2wdavvk6m31mQ1adaa5q64Wv6o=","BQELCH9GRX2vE+f0IkKD8pr54hxKjGdliG/PCsMb8CU=","tO+JM8lUaMaJ6OhRCkFBUDEcoaPkmwRi6ihhYtp5X3M=","VQ3B7HMarZtHoeHJRHv/YmSXZb0frUdgLhMWQV8eOi8=","s2Kj8Q+oO3dXuucA54pv7Qf8C6QQ+w/DX279d1YdbRI=","xx3jRmogRAvkawKGafiLm5SvAqk8fpOMO85zzcPexwk=","Gx5TwIhXnE0wslC6SfW48t//r6toxvDMxp0gsYp8SY8=","v5zcwqoCSCAIOKjdff4nD55F2ybl3I66BEPYmAVp7AE=","5e4jAlKOzW6ZxneQRuJq8zssJE6IM6WsE09kTHshM2w=","tjpHBeM5mk5Dcv3L87/kIJ40nbrW4ta3Xq+v6bhB5bY=","dzJSQixUl3kRp/Uv6ug4AWPW+Ardr9/xZN2WUOEywRc=","CuDcaUP0jOMnA2JIuE0NbYjmZ82WoD6WcVZn3YRIrXY=","Sn7FFG7jKcygWWZoEaO072c7Nmozf/GIUnZMNq4DNJw=","8C9XOdAuH5zOlG4yNlfvRNSmmaUmKNBipQaS1bs6geg=","C05GWkfO9gbyf/fsj6aqOOxHMXHDmpdRRazSBxUNd4Q=","gqY3/vL94U2gXvLTk6+dotuU9M86SdL2RePu6QE7x68=","8b+vQJ2gxBkNgABsnleSS1nEWH+5/ptfJzuT/yemJlE=","OVGxsZgSl7q626vRr0jaB8FZkSVXQ5KRGaFZ+8HKAxE=","+Viv7rIFti6AGoih0dQVFDcBykTTJ0bNwqAkC05/kwo=","gSPtw47TlD3Mxu9ltJrEUx4jNG36CV9KXSX/cagJ0Co=","lYXxRaAhKnVP/8KXJMjeHzRliDGTRmmy+i/tVSpbAmQ="]},{"file":"wasm.unityweb","size":3190541,"hash":"74B76D5AAA7D3D54C76849C2D3C0834DC6FBBC2B54E651BBC0849B73F212C470","parts":["u1453YMqTsGaU3AC9g+A/TCVP6MGIU4ChFM2kG8PqbE=","s/Uw9pv49ArnYOteHtDcdU7qGg6PiaqLWI5aOENcpqs=","m4dmZuBr84Is9qe4RdmGhO1MUl5ONG0xv9EWLkEhnS0=","W0sOy4jSjaVJvnBfgMGzdspFag0nz8z+EWvtmY5glk8=","nOyQE9PfVaswDGEOMW00AJtLuZkg1V7kw7BFTfjPcL4=","Ta94YlsMIL51SgNcnljsWCdTMwiUOa0GUECUDae0KQc=","OuRhp8jwSsGrWTY+kS9yCAw+nudGzpf5CINe0q1Y5rQ="]}],"cdnBase":"https://cdn.jsdelivr.net/gh/starbird590/ash-survivors-play@17a72494081dc0744339b17eaf53e6fa3bf61cb0/Build/AshWeb."};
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
    const path = file => 'Build/AshWeb.'+file+'?v='+(assets.find(asset=>asset.file===file)?.hash || 'BBA42166C50C7EA3B22B29EE68A854');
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
          productVersion:'BBA42166C50C7EA3B22B29EE68A854',matchWebGLToCanvasSize:false,autoSyncPersistentDataPath:false,
          showBanner:(text,type) => type==='error' ? fail('浏览器无法初始化游戏',text) : console.warn(text)
        }, progress => {
          const pct = Math.floor(downloads ? 90+10*progress : progress*100);
          $('fill').style.width = pct+'%';
          $('status').textContent = pct>=90 ? '正在部署战场  '+pct+'%' : '正在加载资源  '+pct+'%';
        });
        resize();
        if (document.hidden) suspend();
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
