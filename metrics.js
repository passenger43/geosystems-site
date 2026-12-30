// Fixed event names only. Downloads count outbound clicks, not installations.
(() => {
  function goal(name) {
    if (typeof window.ym === 'function') window.ym(110761250, 'reachGoal', name);
  }
  const route = location.pathname.split('/').pop();
  if (route.startsWith('total-station-bluetooth')) goal('view_bluetooth_guide');
  if (route.startsWith('dxf-stakeout')) goal('view_dxf_guide');

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.pathname.endsWith('axis-20m.dxf')) {
      goal('download_dxf_example');
    } else if (link.hostname === 'github.com' && link.pathname.endsWith('.apk')) {
      if (link.pathname.endsWith('/tsgo-latest.apk')) goal('download_tsgo_apk');
      if (link.pathname.endsWith('/nivelir-latest.apk')) goal('download_nivelir_apk');
    } else if (link.hostname === 'www.rustore.ru') {
      goal('open_rustore');
    } else if (link.hostname === 'appgallery.huawei.com') {
      goal('open_appgallery');
    }
  });

  const block = document.getElementById('compatibility');
  if (block && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(item => item.isIntersecting)) {
        goal('view_compatibility');
        observer.disconnect();
      }
    });
    observer.observe(block);
  }
})();
