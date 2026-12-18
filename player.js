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
  function start() {
    started = true;
    if (!window.WebAssembly || !document.createElement('canvas').getContext('webgl2')) {
      fail('当前浏览器不支持游戏所需的图形功能');
      return;
    }
    const path = file => 'Build/AshWeb.'+file+'?v=6FFA454747DCCD80BA53E610BB7920';
    const loader = document.createElement('script');
    loader.src = path('loader.js');
    loader.onerror = () => fail('无法加载游戏，请检查网络');
    loader.onload = async () => {
      try {
        game = await createUnityInstance(canvas, {
          dataUrl:path('data.unityweb'), frameworkUrl:path('framework.js.unityweb'), codeUrl:path('wasm.unityweb'),
          streamingAssetsUrl:'StreamingAssets',companyName:'Ash Trial',productName:'Imperial Bastion Trial',
          productVersion:'6FFA454747DCCD80BA53E610BB7920',matchWebGLToCanvasSize:false,autoSyncPersistentDataPath:false,
          showBanner:(text,type) => type==='error' ? fail('浏览器无法初始化游戏',text) : console.warn(text)
        }, progress => {
          const pct = Math.floor(progress*100);
          $('fill').style.width = pct+'%';
          $('status').textContent = pct>=90 ? '正在部署战场  '+pct+'%' : '正在加载资源  '+pct+'%';
        });
        resize();
        if (metrics[1] || document.hidden) suspend();
        $('loading').hidden = true;
      } catch(error) { fail('战场加载未完成',error); }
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
