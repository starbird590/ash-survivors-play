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
  // A slow connection should not cost an entire download when a single
  // transfer stalls. Use HTTP range requests on Pages, where ranges are
  // supported. Local static servers can use the standard Unity downloader.
  async function loadParts(path) {
    const sizes = [35474418, 4277036];
    const urls = [path('data.unityweb'),path('wasm.unityweb')];
    const total = sizes[0]+sizes[1], partSize = 512*1024;
    const results = [[],[]], jobs = [];
    let done = 0, partial = 0, cache, stopped = false;
    function progress() {
      $('fill').style.width=((done+partial)/total*90)+'%';
      $('status').textContent='正在加载资源  '+((done+partial)/1048576).toFixed(1)+' / '+(total/1048576).toFixed(1)+' MB';
    }
    try {
      const key = 'ash-player-6FFA454747DCCD80BA53E6103118D2';
      cache = await caches.open(key);
      const old = (await caches.keys()).filter(x=>x.startsWith('ash-player-') && x!==key);
      await Promise.all(old.map(x=>caches.delete(x)));
    } catch (_) { /* Embedded browsers may disable storage. */ }
    for (let a=0;a<2;a++) {
      for(let i=0,start=0;start<sizes[a];i++,start+=partSize)
        jobs.push({a,i,start,end:Math.min(start+partSize,sizes[a])-1});
    }
    async function request(job) {
      const {a,i,start,end} = job;
      const url = urls[a], key = url+'&part='+i, length = end-start+1;
      if (cache) {
        try {
          const entry = await cache.match(key);
          if (entry) {
            const part = await entry.blob();
            if (part.size===length) return part;
          }
        } catch (_) { cache=null; }
      }
      for (let attempt=0;attempt<4&&!stopped;attempt++) {
        const controller=new AbortController();
        // Only interrupt an idle transfer. A slow but flowing connection
        // may need longer than a minute to finish one part.
        let received=0, timer;
        const resetTimer=()=>{
          clearTimeout(timer);
          timer=setTimeout(()=>controller.abort(),90000);
        };
        resetTimer();
        try {
          // CacheStorage keeps complete slices. Skip the browser HTTP cache's
          // single-writer lock so independent byte ranges can load in parallel.
          const r=await fetch(url,{cache:'no-store',headers:{Range:'bytes='+start+'-'+end},signal:controller.signal});
          if(r.status!==206 || r.headers.get('Content-Range')!=='bytes '+start+'-'+end+'/'+sizes[a]){
            controller.abort();
            if (r.status===200) return null;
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
              buffers.push(chunk.value);
              progress();
            }
            blob=new Blob(buffers);
          } else blob=await r.blob();
          if(blob.size!==length) throw Error('Incomplete range');
          if(cache) try{await cache.put(key,new Response(blob));}catch(_){cache=null;}
          return blob;
        }catch(err){
          if(attempt===3)throw err;
          await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
        }finally{clearTimeout(timer);partial-=received;}
      }
    }
    async function worker() {
      while (jobs.length&&!stopped) {
        const job=jobs.shift(), part=await request(job);
        if(!part){stopped=true;return;}
        results[job.a][job.i]=part;
        done+=part.size;
        progress();
      }
    }
    try { await Promise.all(Array.from({length:4},worker)); }
    catch(error){stopped=true;throw error;}
    if(stopped)return null;
    return results.map(parts=>URL.createObjectURL(new Blob(parts,{type:'application/octet-stream'})));
  }
  function start() {
    started = true;
    if (!window.WebAssembly || !document.createElement('canvas').getContext('webgl2')) {
      fail('当前浏览器不支持游戏所需的图形功能');
      return;
    }
    const path = file => 'Build/AshWeb.'+file+'?v=6FFA454747DCCD80BA53E6103118D2';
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
          productVersion:'6FFA454747DCCD80BA53E6103118D2',matchWebGLToCanvasSize:false,autoSyncPersistentDataPath:false,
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
