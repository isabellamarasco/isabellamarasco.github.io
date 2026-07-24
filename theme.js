// Shared theme controller: persists choice and keeps every page/tab in sync.
(function(){
  var root = document.documentElement;

  function currentSaved(){
    try { return localStorage.getItem('theme'); } catch(e){ return null; }
  }
  function prefersDark(){
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function resolve(){
    return currentSaved() || (prefersDark() ? 'dark' : 'light');
  }
  function icon(t){ return t === 'dark' ? '☀️' : '🌙'; }

  function apply(theme){
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggle');
    if(btn) btn.textContent = icon(theme);
  }

  // Apply immediately (before paint) so the theme is consistent on every page load.
  apply(resolve());

  document.addEventListener('DOMContentLoaded', function(){
    apply(resolve());
    var btn = document.getElementById('themeToggle');
    if(btn){
      btn.addEventListener('click', function(){
        var next = (root.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
        try { localStorage.setItem('theme', next); } catch(e){}
        apply(next);
      });
    }
    var y = document.getElementById('year');
    if(y) y.textContent = new Date().getFullYear();
  });

  // Live sync: if the choice changes in another open tab/page, update this one too.
  window.addEventListener('storage', function(e){
    if(e.key === 'theme' && e.newValue){ apply(e.newValue); }
  });

  // Re-apply when returning to a cached page (back/forward navigation).
  window.addEventListener('pageshow', function(){ apply(resolve()); });
})();
