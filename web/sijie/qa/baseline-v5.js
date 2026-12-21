// 拾四时 · 原创分层印花和织边。图底与花卉作为独立资产；不使用参考图或提取轮廓。
(function () {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  const rad = d => d * Math.PI / 180;

  // ============ 物候符号意象 ============
  function symbol(cx, cy, size, shape, pal, line, rnd) {
    const u = size / 2;
    switch (shape) {
      case 'sprout': return `<g transform="translate(${cx} ${cy})"><path d="M 0 ${u} Q ${-u * 0.1} ${u * 0.2} 0 ${-u * 0.5}" stroke="${line}" stroke-width="1.6" fill="none"/><path d="M 0 ${-u * 0.3} Q ${-u * 0.7} ${-u * 0.6} ${-u * 0.8} ${-u * 0.2} Q ${-u * 0.3} ${-u * 0.1} 0 ${-u * 0.3}" fill="${pal[1]}" stroke="${line}" stroke-width="1.2"/><path d="M 0 ${-u * 0.3} Q ${u * 0.7} ${-u * 0.6} ${u * 0.8} ${-u * 0.2} Q ${u * 0.3} ${-u * 0.1} 0 ${-u * 0.3}" fill="${pal[1]}" stroke="${line}" stroke-width="1.2"/></g>`;
      case 'wind': {
        let w = `<g transform="translate(${cx} ${cy})">`;
        for (let i = 0; i < 3; i++) {
          const y0 = -u * 0.5 + i * u * 0.5;
          w += `<path d="M ${-u} ${y0} Q 0 ${y0 - u * 0.35} ${u * 0.9} ${y0 + u * 0.1}" stroke="${line}" stroke-width="1.4" fill="none" stroke-opacity="0.6"/>`;
        }
        return w + '</g>';
      }
      case 'ripple': {
        let r = `<g transform="translate(${cx} ${cy})">`;
        for (let i = 0; i < 3; i++) {
          r += `<path d="M ${-u + i * 2} ${i * u * 0.45} Q 0 ${i * u * 0.45 - u * 0.4} ${u - i * 2} ${i * u * 0.45}" stroke="${pal[3]}" stroke-width="1.5" fill="none" stroke-opacity="0.55"/>`;
        }
        return r + '</g>';
      }
      case 'goose': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u} ${-u * 0.2} Q ${-u * 0.4} ${-u * 0.55} 0 0 Q ${u * 0.4} ${-u * 0.55} ${u} ${-u * 0.2}" stroke="${line}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M ${-u * 0.45} ${u * 0.4} Q ${-u * 0.2} ${u * 0.1} 0 ${u * 0.5}" stroke="${line}" stroke-width="1.2" fill="none" stroke-opacity="0.6"/></g>`;
      case 'bird': return `<g transform="translate(${cx} ${cy})"><path d="M 0 0 Q ${-u * 0.5} ${-u * 0.4} ${-u * 0.3} ${-u * 0.9} Q 0 ${-u * 0.6} ${u * 0.6} ${-u * 0.4} Q ${u * 0.4} 0 0 0 Z" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/><circle cx="${u * 0.3}" cy="${-u * 0.6}" r="${u * 0.07}" fill="${line}"/><path d="M ${u * 0.55} ${-u * 0.55} L ${u * 0.85} ${-u * 0.65}" stroke="${line}" stroke-width="1.4"/></g>`;
      case 'thunder': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.8} ${-u * 0.3} Q ${-u * 0.7} ${-u * 0.8} 0 ${-u * 0.75} Q ${u * 0.7} ${-u * 0.8} ${u * 0.75} ${-u * 0.25} Q ${u * 0.4} ${u * 0.05} 0 0 Q ${-u * 0.5} ${u * 0.05} ${-u * 0.8} ${-u * 0.3}" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/><path d="M ${-u * 0.1} 0 L ${u * 0.25} ${u * 0.3} L 0 ${u * 0.35} L ${u * 0.3} ${u * 0.85}" stroke="${pal[3]}" stroke-width="2.2" fill="none"/></g>`;
      case 'rainline': {
        let r = `<g transform="translate(${cx} ${cy})">`;
        for (let i = 0; i < 4; i++) {
          const x0 = -u + i * u * 0.6;
          r += `<line x1="${x0}" y1="${-u * 0.8}" x2="${x0 - u * 0.25}" y2="${u * 0.8}" stroke="${pal[3]}" stroke-width="1.3" stroke-opacity="0.5" stroke-linecap="round"/>`;
        }
        return r + '</g>';
      }
      case 'rainbow': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u} ${u * 0.5} A ${u} ${u} 0 0 1 ${u} ${u * 0.5}" stroke="${pal[2]}" stroke-width="2.2" fill="none"/><path d="M ${-u * 0.75} ${u * 0.5} A ${u * 0.75} ${u * 0.75} 0 0 1 ${u * 0.75} ${u * 0.5}" stroke="${pal[1]}" stroke-width="2" fill="none"/></g>`;
      case 'balance': return `<g transform="translate(${cx} ${cy})"><circle r="${u * 0.85}" fill="${pal[1]}" stroke="${line}" stroke-width="1.5"/><path d="M 0 ${-u * 0.85} A ${u * 0.85} ${u * 0.85} 0 0 1 0 ${u * 0.85} A ${u * 0.42} ${u * 0.42} 0 0 1 0 ${-u * 0.85} Z" fill="${pal[3]}"/><circle cy="${-u * 0.42}" r="${u * 0.12}" fill="${pal[3]}"/><circle cy="${u * 0.42}" r="${u * 0.12}" fill="${pal[1]}"/></g>`;
      case 'wheat': {
        let w = `<g transform="translate(${cx} ${cy})"><path d="M 0 ${u} L 0 ${-u * 0.6}" stroke="${line}" stroke-width="1.5"/>`;
        for (let i = 0; i < 5; i++) {
          const y = u * 0.7 - i * u * 0.32;
          w += `<path d="M 0 ${y} Q ${-u * 0.5} ${y - u * 0.2} ${-u * 0.35} ${y - u * 0.45} Q ${-u * 0.1} ${y - u * 0.15} 0 ${y}" fill="${pal[2]}" stroke="${line}" stroke-width="1"/><path d="M 0 ${y} Q ${u * 0.5} ${y - u * 0.2} ${u * 0.35} ${y - u * 0.45} Q ${u * 0.1} ${y - u * 0.15} 0 ${y}" fill="${pal[2]}" stroke="${line}" stroke-width="1"/>`;
        }
        return w + '</g>';
      }
      case 'cicada': return `<g transform="translate(${cx} ${cy})"><ellipse rx="${u * 0.35}" ry="${u * 0.7}" fill="${pal[2]}" stroke="${line}" stroke-width="1.3"/><path d="M ${-u * 0.3} ${-u * 0.3} Q ${-u} ${-u * 0.5} ${-u * 0.9} ${u * 0.3} Q ${-u * 0.3} ${u * 0.2} ${-u * 0.3} ${-u * 0.3}" fill="${pal[1]}" stroke="${line}" stroke-width="1" fill-opacity="0.7"/><path d="M ${u * 0.3} ${-u * 0.3} Q ${u} ${-u * 0.5} ${u * 0.9} ${u * 0.3} Q ${u * 0.3} ${u * 0.2} ${u * 0.3} ${-u * 0.3}" fill="${pal[1]}" stroke="${line}" stroke-width="1" fill-opacity="0.7"/></g>`;
      case 'insect': return `<g transform="translate(${cx} ${cy})"><ellipse rx="${u * 0.5}" ry="${u * 0.35}" fill="${pal[2]}" stroke="${line}" stroke-width="1.3"/><circle cx="${-u * 0.55}" cy="${-u * 0.1}" r="${u * 0.18}" fill="${pal[3]}"/><path d="M ${-u * 0.2} ${-u * 0.3} Q 0 ${-u * 0.8} ${u * 0.3} ${-u * 0.35} M ${-u * 0.1} ${u * 0.3} Q 0 ${u * 0.75} ${u * 0.25} ${u * 0.3}" stroke="${line}" stroke-width="1" fill="none"/></g>`;
      case 'frog': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.7} ${u * 0.3} Q ${-u * 0.75} ${-u * 0.4} 0 ${-u * 0.55} Q ${u * 0.75} ${-u * 0.4} ${u * 0.7} ${u * 0.3} Q 0 ${u * 0.75} ${-u * 0.7} ${u * 0.3}" fill="${pal[2]}" stroke="${line}" stroke-width="1.4"/><circle cx="${-u * 0.3}" cy="${-u * 0.35}" r="${u * 0.13}" fill="${pal[0]}"/><circle cx="${u * 0.3}" cy="${-u * 0.35}" r="${u * 0.13}" fill="${pal[0]}"/></g>`;
      case 'firefly': return `<g transform="translate(${cx} ${cy})"><circle r="${u * 0.2}" fill="${pal[2]}" stroke="${line}" stroke-width="1"/><circle r="${u * 0.42}" fill="none" stroke="${pal[2]}" stroke-width="1" stroke-opacity="0.4"/><circle r="${u * 0.68}" fill="none" stroke="${pal[1]}" stroke-width="0.8" stroke-opacity="0.3"/></g>`;
      case 'dew': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u} ${u * 0.4} Q 0 ${u * 0.7} ${u} ${u * 0.4} Q 0 ${u * 0.1} ${-u} ${u * 0.4}" fill="${pal[1]}" stroke="${line}" stroke-width="1.3"/><circle cy="${-u * 0.25}" r="${u * 0.38}" fill="${pal[0]}" stroke="${line}" stroke-width="1.4"/><circle cx="${-u * 0.12}" cy="${-u * 0.38}" r="${u * 0.1}" fill="#ffffff" opacity="0.8"/></g>`;
      case 'moon': return `<g transform="translate(${cx} ${cy})"><circle r="${u * 0.75}" fill="${pal[1]}" stroke="${line}" stroke-width="1.5"/><circle r="${u * 0.62}" fill="none" stroke="${pal[2]}" stroke-width="1" stroke-opacity="0.5"/><path d="M ${-u * 0.35} ${-u * 0.15} Q ${-u * 0.15} ${-u * 0.3} 0 ${-u * 0.2} Q ${u * 0.2} ${-u * 0.05} ${u * 0.1} ${u * 0.15}" stroke="${pal[3]}" stroke-width="1.2" fill="none" stroke-opacity="0.5"/></g>`;
      case 'sun': {
        let s2 = `<g transform="translate(${cx} ${cy})"><circle r="${u * 0.45}" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/>`;
        for (let i = 0; i < 8; i++) {
          const a = i * 45;
          s2 += `<line x1="${(Math.cos(rad(a)) * u * 0.55).toFixed(1)}" y1="${(Math.sin(rad(a)) * u * 0.55).toFixed(1)}" x2="${(Math.cos(rad(a)) * u * 0.85).toFixed(1)}" y2="${(Math.sin(rad(a)) * u * 0.85).toFixed(1)}" stroke="${line}" stroke-width="1.3" stroke-linecap="round"/>`;
        }
        return s2 + '</g>';
      }
      case 'snow': {
        let s2 = `<g transform="translate(${cx} ${cy})">`;
        for (let i = 0; i < 6; i++) {
          const a = i * 60;
          s2 += `<line x1="0" y1="0" x2="${(Math.cos(rad(a)) * u * 0.8).toFixed(1)}" y2="${(Math.sin(rad(a)) * u * 0.8).toFixed(1)}" stroke="${line}" stroke-width="1.4" stroke-linecap="round"/>`;
          const bx = Math.cos(rad(a)) * u * 0.5, by = Math.sin(rad(a)) * u * 0.5;
          s2 += `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + Math.cos(rad(a + 40)) * u * 0.22).toFixed(1)}" y2="${(by + Math.sin(rad(a + 40)) * u * 0.22).toFixed(1)}" stroke="${line}" stroke-width="1" stroke-opacity="0.6"/>`;
        }
        return s2 + '</g>';
      }
      case 'ice': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.8} ${-u * 0.6} L ${-u * 0.2} ${-u * 0.1} L ${-u * 0.6} ${u * 0.5} M ${-u * 0.2} ${-u * 0.1} L ${u * 0.5} ${-u * 0.3} M ${-u * 0.2} ${-u * 0.1} L ${u * 0.2} ${u * 0.6}" stroke="${pal[3]}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-opacity="0.6"/><circle cx="${-u * 0.2}" cy="${-u * 0.1}" r="${u * 0.12}" fill="${pal[1]}"/></g>`;
      case 'maple': return `<g transform="translate(${cx} ${cy})"><path d="M 0 ${-u} L ${u * 0.25} ${-u * 0.3} L ${u * 0.85} ${-u * 0.35} L ${u * 0.4} ${u * 0.15} L ${u * 0.6} ${u * 0.8} L 0 ${u * 0.45} L ${-u * 0.6} ${u * 0.8} L ${-u * 0.4} ${u * 0.15} L ${-u * 0.85} ${-u * 0.35} L ${-u * 0.25} ${-u * 0.3} Z" fill="${pal[2]}" stroke="${line}" stroke-width="1.4"/><line x1="0" y1="${-u * 0.8}" x2="0" y2="${u * 0.4}" stroke="${line}" stroke-width="1"/></g>`;
      case 'leaf': return `<g transform="translate(${cx} ${cy}) rotate(${(rnd() * 60 - 30).toFixed(0)})"><path d="M 0 ${-u * 0.85} Q ${u * 0.55} ${-u * 0.4} ${u * 0.3} ${u * 0.5} Q 0 ${u * 0.8} ${-u * 0.3} ${u * 0.5} Q ${-u * 0.55} ${-u * 0.4} 0 ${-u * 0.85}" fill="${pal[2]}" stroke="${line}" stroke-width="1.3"/><line x1="0" y1="${-u * 0.7}" x2="0" y2="${u * 0.6}" stroke="${line}" stroke-width="0.8" stroke-opacity="0.5"/></g>`;
      case 'antler': return `<g transform="translate(${cx} ${cy})"><path d="M 0 ${u * 0.8} L 0 0 M 0 0 L ${-u * 0.6} ${-u * 0.5} M ${-u * 0.4} ${-u * 0.3} L ${-u * 0.8} ${-u * 0.6} M 0 0 L ${u * 0.6} ${-u * 0.5} M ${u * 0.4} ${-u * 0.3} L ${u * 0.8} ${-u * 0.6}" stroke="${line}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
      case 'lotusleaf': return `<g transform="translate(${cx} ${cy})"><path d="M 0 ${u * 0.2} Q ${-u} ${u * 0.1} ${-u * 0.85} ${-u * 0.4} Q 0 ${-u * 0.75} ${u * 0.85} ${-u * 0.4} Q ${u} ${u * 0.1} 0 ${u * 0.2}" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/><line x1="0" y1="${u * 0.15}" x2="0" y2="${u * 0.7}" stroke="${line}" stroke-width="1.4"/></g>`;
      case 'lotusseed': {
        let s2 = `<g transform="translate(${cx} ${cy})"><path d="M 0 ${-u * 0.7} Q ${u * 0.8} ${-u * 0.4} ${u * 0.6} ${u * 0.35} Q 0 ${u * 0.8} ${-u * 0.6} ${u * 0.35} Q ${-u * 0.8} ${-u * 0.4} 0 ${-u * 0.7}" fill="${pal[2]}" stroke="${line}" stroke-width="1.4"/>`;
        [[0, -0.25], [-0.3, -0.05], [0.3, -0.05], [-0.15, 0.2], [0.15, 0.2]].forEach(([dx, dy]) => { s2 += `<circle cx="${(dx * u).toFixed(1)}" cy="${(dy * u).toFixed(1)}" r="${(u * 0.14).toFixed(1)}" fill="${pal[3]}"/>`; });
        return s2 + '</g>';
      }
      case 'mountain': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u} ${u * 0.6} L ${-u * 0.3} ${-u * 0.5} L ${u * 0.1} ${u * 0.1} L ${u * 0.45} ${-u * 0.7} L ${u} ${u * 0.6}" stroke="${line}" stroke-width="1.8" fill="none" stroke-linejoin="round"/><circle cx="${u * 0.55}" cy="${-u * 0.5}" r="${u * 0.15}" fill="${pal[1]}"/></g>`;
      case 'tea': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.7} ${u * 0.2} Q 0 ${u * 0.7} ${u * 0.7} ${u * 0.2}" stroke="${line}" stroke-width="1.6" fill="none"/><path d="M ${-u * 0.35} ${u * 0.1} Q 0 ${-u * 0.4} ${u * 0.35} ${u * 0.1} Q 0 ${u * 0.35} ${-u * 0.35} ${u * 0.1}" fill="${pal[2]}" stroke="${line}" stroke-width="1.3"/><path d="M ${-u * 0.15} ${-u * 0.5} Q 0 ${-u * 0.75} ${u * 0.15} ${-u * 0.5}" stroke="${pal[3]}" stroke-width="1.3" fill="none" stroke-opacity="0.6"/></g>`;
      case 'ribbon': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.8} ${-u * 0.5} Q 0 ${-u * 0.8} ${u * 0.7} ${u * 0.2} Q ${u * 0.3} ${u * 0.5} ${u * 0.6} ${u * 0.8}" stroke="${pal[2]}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M ${-u * 0.5} ${-u * 0.6} Q ${u * 0.1} ${-u * 0.5} ${u * 0.4} ${u * 0.05}" stroke="${line}" stroke-width="1" fill="none" stroke-opacity="0.5"/></g>`;
      case 'seedling': {
        let s2 = `<g transform="translate(${cx} ${cy})">`;
        for (let i = -1; i <= 1; i++) {
          s2 += `<path d="M ${i * u * 0.4} ${u * 0.6} Q ${i * u * 0.4} ${-u * 0.1} ${i * u * 0.4 + u * 0.25} ${-u * 0.6}" stroke="${pal[2]}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
        }
        return s2 + '</g>';
      }
      case 'vine': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.8} ${u * 0.6} Q ${-u * 0.3} ${-u * 0.7} ${u * 0.6} ${-u * 0.2} Q ${u * 0.9} 0 ${u * 0.5} ${u * 0.5}" stroke="${pal[2]}" stroke-width="1.6" fill="none"/><circle cx="${u * 0.1}" cy="${-u * 0.5}" r="${u * 0.18}" fill="${pal[1]}" stroke="${line}" stroke-width="1.1"/></g>`;
      case 'chick': return `<g transform="translate(${cx} ${cy})"><circle cy="${u * 0.1}" r="${u * 0.5}" fill="${pal[1]}" stroke="${line}" stroke-width="1.3"/><circle cx="${-u * 0.3}" cy="${-u * 0.45}" r="${u * 0.28}" fill="${pal[1]}" stroke="${line}" stroke-width="1.3"/><path d="M ${-u * 0.52} ${-u * 0.45} L ${-u * 0.75} ${-u * 0.4} L ${-u * 0.52} ${-u * 0.32}" fill="${pal[3]}"/><circle cx="${-u * 0.38}" cy="${-u * 0.52}" r="${u * 0.06}" fill="${line}"/></g>`;
      case 'dumpling': return `<g transform="translate(${cx} ${cy})"><path d="M ${-u * 0.75} ${u * 0.1} Q 0 ${-u * 0.7} ${u * 0.75} ${u * 0.1} Q 0 ${u * 0.55} ${-u * 0.75} ${u * 0.1}" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/><path d="M ${-u * 0.55} ${u * 0.02} Q 0 ${-u * 0.3} ${u * 0.55} ${u * 0.02}" stroke="${line}" stroke-width="1" fill="none" stroke-dasharray="3 3"/></g>`;
      case 'chrys': {
        let s2 = `<g transform="translate(${cx} ${cy})">`;
        for (let i = 0; i < 12; i++) {
          const a = i * 30;
          s2 += `<path d="M 0 0 Q ${(Math.cos(rad(a)) * u * 0.5).toFixed(1)} ${(Math.sin(rad(a)) * u * 0.5).toFixed(1)} ${(Math.cos(rad(a)) * u * 0.85).toFixed(1)} ${(Math.sin(rad(a)) * u * 0.85).toFixed(1)}" stroke="${pal[2]}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
        }
        return s2 + `<circle r="${u * 0.2}" fill="${pal[3]}"/></g>`;
      }
      default: return `<g transform="translate(${cx} ${cy})"><circle r="${u * 0.3}" fill="${pal[2]}" stroke="${line}" stroke-width="1.2"/></g>`;
    }
  }

  // ============ 丝织意象 ============
  function silkPattern(cx, cy, size, shape, pal, line, rnd) {
    const u = size / 2;
    if (['twill','shuttle','jacquard'].includes(shape)) {
      const d=shape==='shuttle'?0:shape==='jacquard'?1:2;
      let out=`<g transform="translate(${cx} ${cy})"><path d="M0 ${-u} L${u*.83} 0 0 ${u} ${-u*.83} 0Z" fill="${pal[2]}" stroke="${line}" stroke-width="1.2"/>`;
      for(let i=-2;i<=2;i++){
        const v=u*i*.18,w=u*(.54-Math.abs(i)*.09);
        out+=d===0?`<path d="M${-w} ${v} Q0 ${v-u*.35} ${w} ${v} Q0 ${v+u*.22} ${-w} ${v}" fill="${i%2?pal[0]:pal[3]}" stroke="${line}" stroke-width=".65"/>`:d===1?`<path d="M${-w} ${v}l${w} ${-u*.20} ${w} ${u*.20} ${-w} ${u*.19}Z" fill="none" stroke="${pal[0]}" stroke-width="1.3"/>`:`<path d="M${-w} ${v+u*.29}L${w} ${v-u*.29}" stroke="${i%2?line:pal[0]}" stroke-width="1.5"/>`;
      }
      return out+'</g>';
    }
    if (shape === 'silkmoth') {
      let s = `<g transform="translate(${cx} ${cy})">`;
      s += `<ellipse rx="${u * 0.42}" ry="${u * 0.62}" fill="${pal[1]}" stroke="${line}" stroke-width="1.4"/>`;
      for (let i = -2; i <= 2; i++) {
        s += `<path d="M ${-u * 0.4} ${i * u * 0.18} Q 0 ${i * u * 0.18 + u * 0.06} ${u * 0.4} ${i * u * 0.18 - u * 0.02}" stroke="${line}" stroke-width="0.8" fill="none" stroke-opacity="0.5"/>`;
      }
      s += `<path d="M ${u * 0.3} ${-u * 0.1} Q ${u * 0.9} ${-u * 0.5} ${u * 0.85} ${-u * 0.85}" stroke="${pal[3]}" stroke-width="1.2" fill="none"/>`;
      return s + '</g>';
    }
    return symbol(cx, cy, size, shape === 'ripple' ? 'ripple' : 'rainline', pal, line, rnd);
  }

  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dims = 800, inset = 48, middle = 400;
  function medallion(mode,r){
    const n=mode===1?8:mode===2?12:16;
    return Array.from({length:n},(_,i)=>{const a=rad(i*360/n+(mode===1?22.5:0)),len=i%2?r*.82:r;return [(400+Math.cos(a)*len).toFixed(2),(400+Math.sin(a)*len).toFixed(2)].join(',');}).join(' ');
  }
  let serial = 0;
  const hexRE=/^#[a-f\d]{6}$/i;
  function mix(a,b,t){
    return '#'+[1,3,5].map(off=>Math.round(parseInt(a.slice(off,off+2),16)*(1-t)+parseInt(b.slice(off,off+2),16)*t).toString(16).padStart(2,'0')).join('');
  }
  function gradient(list,n){
    return Array.from({length:n},(_,i)=>{const p=i*(list.length-1)/(n-1),lo=Math.floor(p);return mix(list[lo],list[Math.min(lo+1,list.length-1)],p-lo);});
  }
  const getBase=t=>(t.palette||[]).every(c=>hexRE.test(c))&&t.palette?.length===5?t.palette:['#f2eeea','#e8cbc2','#cc9b93','#a56e66','#77514d'];
  function colorPlan(term,override){
    const b=getBase(term),a=override;
    if(a?.length===8&&a.every(c=>hexRE.test(c))){
      return {frame:[a[0],a[1],a[3],a[6],a[7]],field:[a[7],a[5],a[4],a[3],a[2],a[1],mix(a[1],a[0],.58),a[0]],
        flower:[a[7],a[5],a[4],a[3],a[2],a[1],mix(a[1],'#fbf5e8',.56),a[0]]};
    }
    const p=a?.length===5&&a.every(c=>hexRE.test(c))?a:b;
    return {frame:p,field:gradient([...p].reverse(),8),flower:gradient([p[4],p[3],p[2],p[1],'#fbf5e8'],8)};
  }
  function plates(layers,colors,editable,thumbnail){
    return layers.map((parts,i)=>{
      const values=editable?parts:[(thumbnail?parts.filter(d=>d.length>43):parts).join('')];
      return `<g data-plate="${i+1}" fill="${colors[i]}" fill-rule="evenodd">${values.filter(Boolean).map((d,j)=>`<path ${editable?`data-piece="${j+1}" `:''}d="${d}"/>`).join('')}</g>`;
    }).join('');
  }
  function exportSprig(term, opts={}){
    const t=window.VECTOR_ART?.[term.id];if(!t)return '';
    const p=colorPlan(term,opts.paletteOverride);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="704" height="704" viewBox="0 0 704 704"><title>${esc(term.name)} · 花枝副纹</title>${plates(t.s,p.flower,opts.editable!==false,opts.thumbnail===true)}</svg>`;
  }
  function use(id,x,y,size,angle,flip){
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${flip?-1:1} 1)"><use href="#${id}" transform="translate(${-size/2} ${-size/2}) scale(${size/100})"/></g>`;
  }
  // A DIY layer owns one painted placement; its child retains the print transform.
  function diy(id,name,x,y,orbit,angle,mirror){
    return `<g data-diy-id="${esc(id)}" data-diy-name="${esc(name)}" data-diy-origin="${x} ${y}" data-diy-orbit="${esc(orbit)}" data-diy-angle="${angle}" data-diy-mirror="${mirror}">`;
  }
  function frame(id,p,rank){
    const [cream,cloud,middle,line,ink]=p;
    let out=`<rect width="800" height="800" fill="${ink}"/><rect x="9" y="9" width="782" height="782" rx="2" fill="${line}"/><rect x="18" y="18" width="764" height="764" fill="url(#${id}ed)"/><rect x="38" y="38" width="724" height="724" fill="${cream}"/>`;
    for(const n of [8,14,36,43,48])out+=`<rect x="${n}" y="${n}" width="${800-2*n}" height="${800-2*n}" fill="none" stroke="${n===14||n===43?middle:cream}" stroke-width="${n===48?1.3:0.8}"/>`;
    for(const angle of [0,90,180,270]){
      out+=`<g transform="rotate(${angle} 400 400)"><path d="M14 47L14 14H48L39 20Q27 17 22 27L21 39Z" fill="${ink}" stroke="${cream}" stroke-width="1"/><path d="M22 22Q36 20 39 24Q28 25 25 39Q21 36 22 22" fill="${cloud}"/>`;
      const step=rank%2?18:22;
      for(let x=58;x<750;x+=step)out+=`<path d="M${x-5} 27l5 -4l5 4l-5 4Z" fill="${(x+rank)%3?cloud:cream}"/><circle cx="${x+step/2}" cy="27" r="1.15" fill="${ink}"/>`;
      out+='</g>';
    }
    return out;
  }
  function emblem(m){
    const shapes={catkin:'leaf',silkmoth:'silkmoth',seedling:'seedling',wind:'wind',ribbon:'ribbon'};
    return shapes[m.shape]||m.shape||'leaf';
  }
  function generate(term, seed='print', opts={}){
    const colors=colorPlan(term,opts.paletteOverride), p=colors.frame, [cream,cloud,mid,line,ink]=p;
    const accent=hexRE.test(opts.accent||'')?opts.accent:null;
    const termIndex=(window.SOLAR_TERMS||[]).findIndex(t=>t.id===term.id);
    const rand=mulberry32(hashStr(term.id+String(seed))), rank=Math.max(0,termIndex);
    const id='sj'+(++serial)+'-';
    const selected=Array.isArray(opts.motifs)?opts.motifs:(term.motifs||[]).slice(0,2);
    const actual=new Set((term.motifs||[]).map(m=>m.id));
    const motifs=(term.motifs||[]).filter(m=>actual.has(m.id)&&selected.some(x=>(typeof x==='string'?x:x.id)===m.id));
    const art=window.VECTOR_ART?.[term.id];
    const field=art?.f, flower=art?.s;
    const editable=opts.editable===true;
    const density=Number(opts.density)||1;
    const kaleidoCount=[4,8,12].includes(Number(opts.kaleidoCount))?Number(opts.kaleidoCount):null;
    const copies=kaleidoCount||(density>.99?density>1.1?8:4:2);
    let s=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-label="${esc(term.name)}定制丝巾" data-term="${esc(term.id)}"><title>${esc(term.name)} · 拾四时</title><defs>`;
    s+=`<pattern id="${id}ed" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${mid}"/><path d="M0 4L4 0M4 8L8 4M0 6L6 0M2 8L8 2" stroke="${line}" stroke-width=".8" opacity=".6"/></pattern><pattern id="${id}grain" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4M1 0v4" stroke="${cream}" stroke-width=".55" opacity=".18"/></pattern>`;
    s+=`<clipPath id="${id}inner"><rect x="48" y="48" width="704" height="704"/></clipPath>`;
    const med=rank%3;
    if(field)s+=`<clipPath id="${id}medal"><polygon points="${medallion(med,161)}"/></clipPath>`;
    if(field)s+=`<g id="${id}weave" data-component="纹底母版" transform="scale(${100/1040})"><rect width="1040" height="1040" fill="${colors.field[0]}"/>${plates(field,colors.field.slice(1),editable,opts.thumbnail)}</g>`;
    if(flower&&motifs.some(m=>m.type==='flower'))s+=`<g id="${id}bot" data-component="花枝母版" transform="scale(${100/704})">${plates(flower,accent?colors.flower.map((v,i)=>i===4?accent:v):colors.flower,editable,opts.thumbnail)}</g>`;
    s+='</defs>';
    s+=`<g data-component="卷边层">${frame(id,p,rank)}</g>`;
    s+=`<g clip-path="url(#${id}inner)"><rect x="48" y="48" width="704" height="704" fill="${cloud}"/>`;
    if(field)s+=`<g data-component="满铺纹底"><use href="#${id}weave" transform="translate(48 48) scale(7.04)"/></g>`;
    if(field){
      s+=`<polygon points="${medallion(med,175)}" fill="${ink}" stroke="${cream}" stroke-width="1.7"/><polygon points="${medallion(med,166)}" fill="${cloud}" stroke="${line}" stroke-width="2"/><g data-component="中心折纹" clip-path="url(#${id}medal)"><g transform="rotate(${rank%2?92:-44} 400 400)"><use href="#${id}weave" transform="translate(176 176) scale(4.48)"/></g></g><polygon points="${medallion(med,161)}" fill="none" stroke="${cream}" stroke-width="1.9"/>`;
    }
    const shift=6+Math.round(rand()*54);
    for(const m of motifs){
      const j=term.motifs.findIndex(k=>k.id===m.id), floral=m.type==='flower';
      s+=`<g data-motif-id="${esc(m.id)}">`;
      if(floral&&flower){
        const basis=[28,42,6,14,34,55][rank%6], radius=[148,169,143,163,155,174][rank%6];
        for(let n=0;n<copies;n++){
          const a=(n*360/copies+basis+shift/4),x=middle+radius*Math.cos(rad(a)),y=middle+radius*Math.sin(rad(a));
          s+=diy(m.id+'-ring-'+(n+1),m.name+' · 环纹 '+(n+1),x.toFixed(1),y.toFixed(1),m.id+'-ring',a,n%2===1?-1:1)+use(id+'bot',x.toFixed(1),y.toFixed(1),[179,171,184,157,178,192][rank%6],a+106,n%2===1)+'</g>';
        }
        // Smaller leaf sprigs are rotated toward the centre at each rolled corner.
        for(let n=0;n<4;n++){
          const a=basis+n*90+12,x=middle+Math.cos(rad(a))*305,y=middle+Math.sin(rad(a))*305;
          s+=diy(m.id+'-corner-'+(n+1),m.name+' · 角纹 '+(n+1),x.toFixed(1),y.toFixed(1),m.id+'-corner',a,n%2===0?-1:1)+use(id+'bot',x.toFixed(1),y.toFixed(1),94,a+92,n%2===0)+'</g>';
        }
      }else{
        for(let n=0;n<copies;n++){
          const a=n*360/copies+21*j+shift, radius=[0,278,219,115,70][j]||145;
          const x=middle+Math.cos(rad(a))*radius, y=middle+Math.sin(rad(a))*radius;
          const r=[29,33,31,27,21][j]||26;
          const mirror=kaleidoCount&&n%2===1?-1:1;
          s+=diy(m.id+'-symbol-'+(n+1),m.name+' · 副纹 '+(n+1),x.toFixed(1),y.toFixed(1),m.id+'-symbol',a,mirror)+`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a+90})${mirror===-1?' scale(-1 1)':''}"><path d="M0 ${-r*1.22}Q${r*1.29} ${-r*.7} ${r*.91} 0Q${r*1.07} ${r*.84} 0 ${r*1.18}Q${-r*1.07} ${r*.84} ${-r*.91} 0Q${-r*1.29} ${-r*.7} 0 ${-r*1.22}Z" fill="${cloud}" fill-opacity=".81" stroke="${cream}" stroke-width="1.7"/><ellipse ry="${r*.91}" rx="${r*.73}" fill="none" stroke="${ink}" stroke-width=".8" stroke-dasharray="1.5 2.5"/>`;
          s+=m.type==='silk' ? silkPattern(0,0,r*1.45,emblem(m),p,ink,rand) : symbol(0,0,r*1.45,emblem(m),p,ink,rand);
          s+='</g></g>';
        }
      }
      s+='</g>';
    }
    s+=`<rect x="${inset}" y="${inset}" width="${dims-inset*2}" height="${dims-inset*2}" fill="url(#${id}grain)" pointer-events="none"/></g><rect x="49" y="49" width="702" height="702" fill="none" stroke="${cream}" stroke-width="2"/></svg>`;
    return s;
  }
  window.PatternEngineV5={generate,hashStr,exportSprig,colorPlan};
})();
