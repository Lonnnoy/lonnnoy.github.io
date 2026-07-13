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
  if(!saved){
    saved = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  applyTheme(saved);

  if(toggle){
    toggle.addEventListener('click', function(){
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  function formatDate(d){
    var p = String(d).split('-');
    return p[0] + '年' + Number(p[1]) + '月' + Number(p[2]) + '日';
  }

  var list = document.getElementById('post-list');
  if(list && typeof POSTS !== 'undefined'){
    var sorted = POSTS.slice().sort(function(a,b){ return a.date < b.date ? 1 : -1; });
    var html = '';
    sorted.forEach(function(p){
      var tags = (p.tags && p.tags.length)
        ? '<span class="post-tags">' + p.tags.map(function(t){ return '#' + t; }).join(' ') + '</span>'
        : '';
      html += '<a class="post-card" href="posts/' + p.slug + '.html">'
        + '<div class="post-meta"><span class="post-date">' + formatDate(p.date) + '</span>' + tags + '</div>'
        + '<h3 class="post-title">' + p.title + '</h3>'
        + '<p class="post-excerpt">' + p.excerpt + '</p>'
        + '</a>';
    });
    list.innerHTML = html;
  }
})();
