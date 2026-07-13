(function(){
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  function applyTheme(t){
    root.setAttribute('data-theme', t);
    if(toggle) toggle.textContent = (t === 'dark') ? '浅色' : '深色';
    try { localStorage.setItem('theme', t); } catch(e){}
  }
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch(e){}
  if(!saved) saved = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  applyTheme(saved);
  if(toggle) toggle.addEventListener('click', function(){
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  var listEl = document.getElementById('post-list');
  var viewEl = document.getElementById('post-view');
  if(!listEl && !viewEl) return; // 非博客首页（如 about.html）不执行文章逻辑

  var ALL = [];

  function fmt(d){
    var p = String(d).split(/[-T]/);
    return p[0] + '年' + Number(p[1]) + '月' + Number(p[2]) + '日';
  }
  function esc(s){
    return String(s).replace(/[&<>"]/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
    });
  }

  function renderList(posts){
    posts.sort(function(a,b){ return a.date < b.date ? 1 : -1; });
    var html = '';
    posts.forEach(function(p){
      var tags = (p.tags && p.tags.length) ? '<span class="post-tags">#'+esc(p.tags.join(' #'))+'</span>' : '';
      html += '<a class="post-card" href="#/post/'+esc(p.slug)+'">'
        + '<div class="post-meta"><span class="post-date">'+fmt(p.date)+'</span>'+tags+'</div>'
        + '<h3 class="post-title">'+esc(p.title)+'</h3>'
        + '<p class="post-excerpt">'+esc(p.excerpt)+'</p></a>';
    });
    listEl.innerHTML = html;
  }

  function renderPost(p){
    listEl.style.display = 'none';
    var tags = (p.tags && p.tags.length) ? p.tags.map(function(t){ return '#'+t; }).join(' ') : '';
    var body = (window.marked) ? marked.parse(p.body || '') : esc(p.body || '');
    viewEl.innerHTML = '<a class="back" href="#/">← 返回首页</a>'
      + '<article class="post"><div class="post-meta"><span class="post-date">'+fmt(p.date)+'</span><span class="post-tags">'+esc(tags)+'</span></div>'
      + '<h1 class="post-heading">'+esc(p.title)+'</h1>'
      + '<div class="post-body">'+body+'</div></article>';
    window.scrollTo(0,0);
  }

  function showList(){
    if(viewEl) viewEl.innerHTML = '';
    if(listEl) listEl.style.display = '';
  }

  function route(){
    var m = location.hash.match(/^#\/post\/(.+)$/);
    if(m){
      var p = ALL.filter(function(x){ return x.slug === m[1]; })[0];
      if(p){ renderPost(p); return; }
    }
    showList();
  }

  fetch('posts.json').then(function(r){ return r.json(); }).then(function(data){
    ALL = (data && data.posts) ? data.posts : (Array.isArray(data) ? data : []);
    renderList(ALL);
    route();
  }).catch(function(){
    if(listEl) listEl.innerHTML = '<p style="color:var(--text-soft)">文章加载失败，请刷新。</p>';
  });

  window.addEventListener('hashchange', route);
})();
