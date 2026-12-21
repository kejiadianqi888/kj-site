/* 科嘉电气站点交互：移动端菜单 / FAQ 手风琴 / 容量测算 */
(function () {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.classList.toggle('on', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.acc-item').forEach(function (item) {
    var q = item.querySelector('.acc-q');
    var a = item.querySelector('.acc-a');
    if (!q || !a) return;
    if (item.classList.contains('open')) a.style.maxHeight = a.scrollHeight + 'px';
    q.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.acc-a').style.maxHeight = '0px';
        var oq = other.querySelector('.acc-q');
        if (oq) oq.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  var load = document.getElementById('load');
  if (load) {
    var STD = [5, 10, 15, 20, 30, 45, 60, 90, 100, 150, 200, 300, 400, 500, 600, 800, 1000];
    var type = document.getElementById('type');
    var pf = document.getElementById('pf');
    var out = document.getElementById('resultKva');
    var note = document.getElementById('resultNote');
    var calc = function () {
      var kw = parseFloat(load.value), m = parseFloat(type.value), p = parseFloat(pf.value);
      if (!isFinite(kw) || kw <= 0) {
        out.textContent = '—';
        note.textContent = '输入负载总功率后即时给出建议容量档位。';
        return;
      }
      if (!isFinite(p) || p < 0.4 || p > 1) p = 0.8;
      var need = kw * m / p;
      var pick = STD[STD.length - 1];
      for (var i = 0; i < STD.length; i++) { if (STD[i] >= need) { pick = STD[i]; break; } }
      if (need > STD[STD.length - 1]) pick = Math.ceil(need / 100) * 100;
      out.innerHTML = pick + ' <small>kVA 建议容量</small>';
      note.textContent = '按 ' + kw + 'kW × ' + m + ' 倍余量 ÷ 功率因数 ' + p + ' ≈ ' + need.toFixed(1) + 'kVA，向上取标准档位 ' + pick + 'kVA。多台设备共用或存在同时启动时，请按实际工况再核对。';
    };
    [load, type, pf].forEach(function (el) {
      el.addEventListener('input', calc);
      el.addEventListener('change', calc);
    });
    calc();
  }

  if ('IntersectionObserver' in window) {
    var els = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); });
  }
})();
