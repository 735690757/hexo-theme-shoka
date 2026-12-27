let refreshNavPill
const domInit = function() {
  $.each('.overview .menu > .item', function(el) {
    siteNav.child('.menu').appendChild(el.cloneNode(true));
  })
  refreshNavPill = initNavPill(siteNav.child('.menu'))

  loadCat.addEventListener('click', Loader.vanish);
  menuToggle.addEventListener('click', sideBarToggleHandle);
  $('.dimmer').addEventListener('click', sideBarToggleHandle);

  quickBtn.child('.down').addEventListener('click', goToBottomHandle);
  quickBtn.child('.up').addEventListener('click', backToTopHandle);

  if(!toolBtn) {
    toolBtn = siteHeader.createChild('div', {
      id: 'tool',
      innerHTML: '<div class="item player"></div><div class="item contents"><i class="ic i-list-ol"></i></div><div class="item chat"><i class="ic i-comments"></i></div><div class="item back-to-top"><i class="ic i-arrow-up"></i><span>0%</span></div>'
    });
  }

  toolPlayer = toolBtn.child('.player');
  backToTop = toolBtn.child('.back-to-top');
  goToComment = toolBtn.child('.chat');
  showContents = toolBtn.child('.contents');

  backToTop.addEventListener('click', backToTopHandle);
  goToComment.addEventListener('click', goToCommentHandle);
  showContents.addEventListener('click', sideBarToggleHandle);

  mediaPlayer(toolPlayer)
  $('main').addEventListener('click', function() {
    toolPlayer.player.mini()
  })
}

const pjaxReload = function () {
  pagePosition()

  if(sideBar.hasClass('on')) {
    transition(sideBar, function () {
        sideBar.removeClass('on');
        menuToggle.removeClass('close');
      }); // 'transition.slideRightOut'
  }

  if (document.querySelector('.cover-transition')) return

  $('#main').innerHTML = ''
  $('#main').appendChild(loadCat.lastChild.cloneNode(true));
  pageScroll(0);
}

const getGiscusTheme = function () {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'transparent_dark' : 'light';
}

const updateGiscusTheme = function () {
  var iframe = document.querySelector('iframe.giscus-frame');
  if (!iframe) return;

  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: getGiscusTheme() } } },
    'https://giscus.app'
  );
}

const bindGiscusThemeSync = function () {
  if (window.__giscusThemeObserver) return;

  window.__giscusThemeObserver = new MutationObserver(function () {
    updateGiscusTheme();
  });

  window.__giscusThemeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
}

const mountGiscus = function () {
  var el = document.querySelector('#comments');
  if (!el) return;

  el.innerHTML = '';

  var s = document.createElement('script');
  s.src = 'https://giscus.app/client.js';
  s.async = true;
  s.crossOrigin = 'anonymous';

  s.setAttribute('data-repo', '735690757/735690757.github.io');
  s.setAttribute('data-repo-id', 'R_kgDOJKzxjA');
  s.setAttribute('data-category', 'Announcements');
  s.setAttribute('data-category-id', 'DIC_kwDOJKzxjM4C-8DX');
  s.setAttribute('data-mapping', 'pathname');
  s.setAttribute('data-strict', '0');
  s.setAttribute('data-reactions-enabled', '1');
  s.setAttribute('data-emit-metadata', '0');
  s.setAttribute('data-input-position', 'top');
  s.setAttribute('data-theme', getGiscusTheme());
  s.setAttribute('data-lang', 'zh-CN');
  s.setAttribute('data-loading', 'lazy');

  el.appendChild(s);
}

const siteRefresh = function (reload) {
  LOCAL_HASH = 0
  LOCAL_URL = window.location.href

  vendorCss('katex');
  vendorJs('copy_tex');
  vendorCss('mermaid');
  vendorJs('chart');
  // vendorJs('valine', function() {
  //   var options = Object.assign({}, CONFIG.valine);
  //   options = Object.assign(options, LOCAL.valine||{});
  //   options.el = '#comments';
  //   options.pathname = LOCAL.path;
  //   options.pjax = pjax;
  //   options.lazyload = lazyload;
  //
  //   new MiniValine(options);
  //
  //   setTimeout(function(){
  //     positionInit(1);
  //     postFancybox('.v');
  //   }, 1000);
  // }, window.MiniValine);

  if(!reload) {
    $.each('script[data-pjax]', pjaxScript);
  }

  originTitle = document.title

  resizeHandle()

  menuActive()
  refreshNavPill()

  sideBarTab()
  sidebarTOC()

  registerExtURL()
  postBeauty()
  tabFormat()
  revealPostText()

  toolPlayer.player.load(LOCAL.audio || CONFIG.audio || {})

  Loader.hide()

  const coverTransition = document.querySelector('.cover-transition')
  if (!coverTransition) {
    setTimeout(positionInit, 500)
  } else if (!coverTransition.classList.contains('returning')) {
    const postUrl = LOCAL_URL
    setTimeout(function() {
      if (postUrl === LOCAL_URL && !window.scrollY) positionInit()
    }, 1450)
  }

  cardActive()

  mountGiscus()
  bindGiscusThemeSync()
  updateGiscusTheme()
  lazyload.observe()
}

const siteInit = function () {

  domInit()

  pjax = new Pjax({
            selectors: [
              'head title',
              '.languages',
              '.pjax',
              'script[data-config]'
            ],
            analytics: false,
            cacheBust: false
          })

  CONFIG.quicklink.ignores = LOCAL.ignores
  quicklink.listen(CONFIG.quicklink)

  visibilityListener()
  themeColorListener()

  algoliaSearch(pjax)

  window.addEventListener('scroll', scrollHandle)

  window.addEventListener('resize', resizeHandle)

  window.addEventListener('pjax:send', pjaxReload)

  window.addEventListener('pjax:success', siteRefresh)

  window.addEventListener('beforeunload', function() {
    pagePosition()
  })

  siteRefresh(1)
}

window.addEventListener('DOMContentLoaded', siteInit);

console.log('%c Theme.Shoka v' + CONFIG.version + ' %c https://shoka.lostyu.me/ ', 'color: white; background: #e9546b; padding:5px 0;', 'padding:4px;border:1px solid #e9546b;')
