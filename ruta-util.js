// Utilidades de recorrido compartidas por index.html y transmitir.html
(function(){
  const K = 111320, cosL = Math.cos(-33.575 * Math.PI / 180);
  const xy = p => [p[1] * K * cosL, p[0] * K];

  function Ruta(R){
    this.R = R; this.pts = R.pts; this.cum = [0];
    for (let i = 1; i < R.pts.length; i++){
      const a = xy(R.pts[i-1]), b = xy(R.pts[i]);
      this.cum.push(this.cum[i-1] + Math.hypot(b[0]-a[0], b[1]-a[1]));
    }
    this.L = this.cum[this.cum.length-1];
  }
  // punto [lat,lng] a d metros desde la partida
  Ruta.prototype.puntoEn = function(d){
    const cum = this.cum, pts = this.pts;
    d = Math.max(0, Math.min(d, this.L));
    let i = 1; while (i < cum.length-1 && cum[i] < d) i++;
    const t = (d - cum[i-1]) / ((cum[i] - cum[i-1]) || 1), a = pts[i-1], b = pts[i];
    return [a[0] + (b[0]-a[0]) * t, a[1] + (b[1]-a[1]) * t];
  };
  // distancia a lo largo de la ruta del punto más cercano a p, dentro de [desde, hasta]
  Ruta.prototype.proyectar = function(p, desde, hasta){
    const P = xy(p), cum = this.cum, pts = this.pts; let best = {d: Infinity, s: 0};
    for (let i = 1; i < pts.length; i++){
      if (cum[i] < desde || cum[i-1] > hasta) continue;
      const A = xy(pts[i-1]), B = xy(pts[i]), vx = B[0]-A[0], vy = B[1]-A[1], L2 = vx*vx + vy*vy || 1;
      let t = ((P[0]-A[0]) * vx + (P[1]-A[1]) * vy) / L2; t = Math.max(0, Math.min(1, t));
      const dd = Math.hypot(A[0] + vx*t - P[0], A[1] + vy*t - P[1]);
      if (dd < best.d) best = {d: dd, s: cum[i-1] + (cum[i] - cum[i-1]) * t};
    }
    return best;
  };
  // avance monótono: busca primero cerca del avance anterior (la ruta pasa varias veces por las mismas calles)
  Ruta.prototype.avanzar = function(p, sPrev){
    sPrev = sPrev || 0;
    let b = this.proyectar(p, sPrev - 250, sPrev + 2500);
    if (b.d > 150) { const g = this.proyectar(p, 0, Infinity); if (g.d < b.d) b = g; }
    if (b.d < 400 && b.s >= sPrev - 300) return {s: Math.max(sPrev, b.s), d: b.d, ok: true};
    return {s: sPrev, d: b.d, ok: false};
  };
  Ruta.prototype.sectorEn = function(d){
    let k = 0; this.R.sectores.forEach((s, i) => { if (d >= this.cum[s.desde]) k = i; }); return k;
  };
  window.Ruta = Ruta;
})();
