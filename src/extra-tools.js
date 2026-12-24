/* Whor'Rives v5 — tool tambahan (dimuat sebelum app.js, digabung ke TOOLS oleh app.js) */
(function () {
  const R = [];
  const add = o => { o.local = true; R.push(o); };

  /* ---------- Markdown → HTML ---------- */
  function mdToHtml(src) {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inline = s => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2" style="max-width:100%;border-radius:10px">')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    let out = '', inCode = false, list = '';
    const closeList = () => { if (list) { out += '</' + list + '>'; list = ''; } };
    for (const raw of lines) {
      if (/^```/.test(raw)) { closeList(); out += inCode ? '</code></pre>' : '<pre><code>'; inCode = !inCode; continue; }
      if (inCode) { out += esc(raw) + '\n'; continue; }
      const l = raw.trimEnd();
      if (!l.trim()) { closeList(); continue; }
      let m;
      if ((m = l.match(/^(#{1,6})\s+(.*)$/))) { closeList(); out += '<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'; }
      else if (/^\s*([-*_])\s*\1\s*\1[\s*_-]*$/.test(l)) { closeList(); out += '<hr>'; }
      else if ((m = l.match(/^>\s?(.*)$/))) { closeList(); out += '<blockquote>' + inline(m[1]) + '</blockquote>'; }
      else if ((m = l.match(/^\s*[-*+]\s+(.*)$/))) { if (list !== 'ul') { closeList(); out += '<ul>'; list = 'ul'; } out += '<li>' + inline(m[1]) + '</li>'; }
      else if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { closeList(); out += '<ol>'; list = 'ol'; } out += '<li>' + inline(m[1]) + '</li>'; }
      else { closeList(); out += '<p>' + inline(l) + '</p>'; }
    }
    if (inCode) out += '</code></pre>';
    closeList();
    return out;
  }
  add({
    id: 'md2html', cat: 'teks', name: 'Markdown ke HTML', desc: 'Ubah catatan Markdown jadi HTML rapi atau pratinjau langsung.', icon: '📝',
    fields: [
      { k: 'mode', type: 'select', label: 'Keluaran', opts: [['preview', 'Pratinjau'], ['code', 'Kode HTML']], def: 'preview' },
      { k: 'md', type: 'textarea', label: 'Markdown', rows: 8, def: '# Judul\n\nTulis **tebal**, *miring*, `kode`.\n\n- poin satu\n- poin dua\n\n> kutipan\n\n[link](https://example.com)', ph: '# Judul…' }
    ],
    run: v => {
      const html = mdToHtml(v.md);
      if (v.mode === 'code') return html;
      return { type: 'html', html };
    }
  });

  /* ---------- JSON formatter + validator ---------- */
  add({
    id: 'jsonfmt', cat: 'dev', name: 'JSON Rapi + Validasi', desc: 'Format, minify, sekaligus cek JSON-nya valid atau nggak.', icon: '{ }',
    fields: [
      { k: 'mode', type: 'select', label: 'Aksi', opts: [['pretty', 'Rapikan'], ['min', 'Minify']], def: 'pretty' },
      { k: 'src', type: 'textarea', label: 'JSON', rows: 8, ph: '{"nama":"Whor","aktif":true}' }
    ],
    run: v => {
      let d;
      try { d = JSON.parse(v.src); }
      catch (e) {
        const pos = /position (\d+)/.exec(e.message);
        let info = '';
        if (pos) { const i = +pos[1]; const before = v.src.slice(0, i); info = ' (baris ' + (before.split('\n').length) + ', kolom ' + (i - before.lastIndexOf('\n')) + ')'; }
        throw new Error('JSON nggak valid' + info + ': ' + e.message);
      }
      if (v.mode === 'min') return JSON.stringify(d);
      return { type: 'text', text: JSON.stringify(d, null, 2), note: '✓ JSON valid' + (Array.isArray(d) ? ' · array ' + d.length + ' item' : typeof d === 'object' && d ? ' · object ' + Object.keys(d).length + ' key' : '') };
    }
  });

  /* ---------- CSV ↔ Excel / JSON / Markdown ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',' ) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); cell = ''; rows.push(row); row = []; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.length > 1 || (r[0] || '').trim() !== '');
  }
  add({
    id: 'csv2xls', cat: 'data', name: 'CSV ke Excel', desc: 'Tempel CSV, langsung jadi file Excel (.xls), JSON, atau tabel Markdown.', icon: '📊',
    fields: [
      { k: 'mode', type: 'select', label: 'Keluaran', opts: [['xls', 'File Excel (.xls)'], ['json', 'JSON'], ['md', 'Tabel Markdown']], def: 'xls' },
      { k: 'src', type: 'textarea', label: 'CSV (baris pertama = judul kolom)', rows: 8, def: 'nama,nilai\nApel,12\nJeruk,8\nMangga,15', ph: 'nama,nilai\nApel,12' }
    ],
    run: v => {
      const rows = parseCSV(v.src);
      if (rows.length < 1) throw new Error('CSV kosong');
      if (v.mode === 'json') {
        const head = rows[0];
        const out = rows.slice(1).map(r => { const o = {}; head.forEach((h, i) => o[h.trim()] = (r[i] || '').trim()); return o; });
        return JSON.stringify(out, null, 2);
      }
      if (v.mode === 'md') {
        const e = s => String(s || '').replace(/\|/g, '\\|');
        const head = rows[0], body = rows.slice(1);
        return '| ' + head.map(e).join(' | ') + ' |\n| ' + head.map(() => '---').join(' | ') + ' |\n' + body.map(r => '| ' + head.map((_, i) => e(r[i])).join(' | ') + ' |').join('\n');
      }
      const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const html = '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"><style>td,th{border:1px solid #ccc;padding:4px 8px;font-family:Arial}th{background:#c9f74a}</style></head><body><table>' +
        rows.map((r, i) => '<tr>' + r.map(c => i === 0 ? '<th>' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table></body></html>';
      const blob = new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel' });
      return { type: 'file', blob, name: 'tabel-' + Date.now() + '.xls', note: rows.length - 1 + ' baris data · ' + rows[0].length + ' kolom' };
    }
  });

  /* ---------- gzip/base64 ---------- */
  add({
    id: 'gzipb64', cat: 'dev', name: 'Gzip + Base64', desc: 'Kompres teks jadi gzip base64 atau buka lagi gzip base64 ke teks asli.', icon: '🗜️',
    fields: [
      { k: 'dir', type: 'select', label: 'Arah', opts: [['enc', 'Teks → Gzip Base64'], ['dec', 'Gzip Base64 → Teks']], def: 'enc' },
      { k: 'src', type: 'textarea', label: 'Isi', rows: 6, ph: 'teks atau base64…' }
    ],
    run: async v => {
      const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
      if (v.dir === 'enc') {
        const data = new TextEncoder().encode(v.src);
        const cs = new CompressionStream('gzip');
        const w = cs.writable.getWriter(); w.write(data); w.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        return { type: 'text', text: b64(buf), note: v.src.length + ' karakter → ' + buf.byteLength + ' byte gzip (' + Math.max(1, Math.round(buf.byteLength / Math.max(1, v.src.length) * 100)) + '%)' };
      }
      const raw = atob(v.src.trim());
      const u = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i);
      const cs = new DecompressionStream('gzip');
      const w = cs.writable.getWriter(); w.write(u); w.close();
      let txt;
      try { txt = await new Response(cs.readable).text(); } catch (e) { throw new Error('Bukan gzip base64 yang valid'); }
      return txt;
    }
  });

  /* ---------- tilang ---------- */
  const TILANG = [
    ['helm', 'Tidak pakai helm', 250000, 'Pasal 291 UU 22/2009'],
    ['lampu', 'Menerobos lampu merah', 500000, 'Pasal 287 UU 22/2009'],
    ['cepat', 'Melebihi batas kecepatan', 500000, 'Pasal 287 UU 22/2009'],
    ['sabuk', 'Tidak pakai sabuk pengaman', 250000, 'Pasal 289 UU 22/2009'],
    ['hp', 'Main HP saat nyetir', 750000, 'Pasal 283 UU 22/2009'],
    ['sim', 'Tidak punya SIM', 1000000, 'Pasal 281 UU 22/2009'],
    ['stnk', 'STNK mati / tidak punya', 500000, 'Pasal 288 UU 22/2009'],
    ['arus', 'Melawan arus', 500000, 'Pasal 287 UU 22/2009'],
    ['atap', 'Angkut orang di atap/bak', 500000, 'Pasal 303 UU 22/2009'],
    ['plat', 'Plat nomor tidak terpasang/resmi', 500000, 'Pasal 280 UU 22/2009']
  ];
  add({
    id: 'tilang', cat: 'data', name: 'Cek Denda Tilang', desc: 'Perkirakan denda maksimum tilang sesuai UU Lalu Lintas + jumlah pelanggaran.', icon: '🚦',
    fields: [
      { k: 'jenis', type: 'select', label: 'Pelanggaran', opts: TILANG.map(t => [t[0], t[1]]), def: 'helm' },
      { k: 'n', type: 'number', label: 'Berapa kali', def: '1' }
    ],
    run: v => {
      const t = TILANG.find(x => x[0] === v.jenis);
      const n = Math.max(1, Math.min(99, parseInt(v.n, 10) || 1));
      const tot = t[2] * n;
      const rp = x => 'Rp ' + x.toLocaleString('id-ID');
      return { type: 'text', note: t[3], text: t[1] + '\nDenda maksimum: ' + rp(t[2]) + (n > 1 ? ' × ' + n + ' = ' + rp(tot) : '') + '\n\nCatatan: angka ini batas maksimum di undang-undang. Hakim di sidang bisa menjatuhkan denda lebih rendah, atau putusan lain (tilang ditempat, denda + kurungan).' };
    }
  });

  /* ---------- pajak praktis ---------- */
  add({
    id: 'pajak', cat: 'data', name: 'Hitung Pajak Praktis', desc: 'PPN 11%, PPh final UMKM 0,5%, atau PPh 23 2% — langsung lihat rinciannya.', icon: '🧾',
    fields: [
      { k: 'jenis', type: 'select', label: 'Jenis pajak', opts: [['ppn', 'PPN 11% (tambah ke harga)'], ['umkm', 'PPh final UMKM 0,5%'], ['ph23', 'PPh 23 2% (jasa/royalti)']], def: 'ppn' },
      { k: 'nominal', type: 'number', label: 'Nilai (Rp)', def: '100000' }
    ],
    run: v => {
      const x = Math.max(0, +v.nominal || 0);
      const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
      let t = [], out = '';
      if (v.jenis === 'ppn') { const p = x * 0.11; out = rp(x + p); t = ['Dasar pengenaan: ' + rp(x), 'PPN 11%: ' + rp(p), 'Total bayar: ' + rp(x + p)]; }
      else if (v.jenis === 'umkm') { const p = x * 0.005; out = rp(p); t = ['Peredaran bruto: ' + rp(x), 'PPh final 0,5%: ' + rp(p), 'Sisa bersih: ' + rp(x - p)]; }
      else { const p = x * 0.02; out = rp(p); t = ['Nilai bruto: ' + rp(x), 'PPh 23 (2%): ' + rp(p), 'Dibayarkan ke penerima: ' + rp(x - p)]; }
      return { type: 'text', note: 'Estimasi cepat, bukan pengganti hitungan konsultan pajak.', text: t.join('\n') + '\n\nIntinya: ' + out };
    }
  });

  /* ---------- hari libur tetap + hitung mundur ---------- */
  add({
    id: 'liburnas', cat: 'produktif', name: 'Libur Nasional Tetap', desc: 'Daftar libur nasional tanggal tetap + hitung mundur ke libur berikutnya.', icon: '📅',
    fields: [{ k: 'y', type: 'select', label: 'Tahun', opts: [['0', 'Tahun ini'], ['1', 'Tahun depan']], def: '0' }],
    run: v => {
      const H = [[1, 1, 'Tahun Baru Masehi'], [5, 1, 'Hari Buruh Internasional'], [6, 1, 'Hari Lahir Pancasila'], [8, 17, 'Hari Kemerdekaan RI'], [12, 25, 'Hari Natal']];
      const now = new Date(); const year = now.getFullYear() + (+v.y || 0);
      const pad = n => String(n).padStart(2, '0');
      const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const rows = H.map(([m, d, n]) => { const dt = new Date(year, m - 1, d); const left = Math.ceil((dt - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000); return { dt, n, left }; });
      const next = rows.filter(r => r.left >= 0).sort((a, b) => a.left - b.left)[0];
      const list = rows.map(r => '• ' + HARI[r.dt.getDay()] + ', ' + r.dt.getDate() + ' ' + BLN[r.dt.getMonth()] + ' ' + year + ' — ' + r.n + (r.left >= 0 ? ' (' + r.left + ' hari lagi)' : ' (lewat)')).join('\n');
      return { type: 'text', note: 'Libur keagamaan & cuti bersama (Idul Fitri, Nyepi, Imlek, dll) tanggalnya ikut kalender & SKB pemerintah — cek situs resmi biar nggak salah cuti.', text: (next ? '⏳ Libur tetap terdekat: ' + next.n + ' — ' + next.left + ' hari lagi\n\n' : '') + 'Libur nasional tanggal tetap ' + year + ':\n' + list };
    }
  });

  /* ---------- warisan (faraid ringkas) ---------- */
  add({
    id: 'waris', cat: 'data', name: 'Kalkulator Warisan', desc: 'Hitung bagian ahli waris (faraid ringkas) + lihat rumusnya.', icon: '🕌',
    fields: [
      { k: 'harta', type: 'number', label: 'Harta bersih (Rp, setelah utang & wasiat)', def: '100000000' },
      { k: 'pasangan', type: 'select', label: 'Pasangan', opts: [['none', 'Tidak ada'], ['suami', 'Suami'], ['istri', 'Istri']], def: 'istri' },
      { k: 'anakL', type: 'number', label: 'Anak laki-laki', def: '1' },
      { k: 'anakP', type: 'number', label: 'Anak perempuan', def: '1' },
      { k: 'ibu', type: 'select', label: 'Ibu', opts: [['ada', 'Ada'], ['tidak', 'Tidak ada']], def: 'ada' },
      { k: 'ayah', type: 'select', label: 'Ayah', opts: [['ada', 'Ada'], ['tidak', 'Tidak ada']], def: 'ada' }
    ],
    run: v => {
      const H = Math.max(0, +v.harta || 0);
      const L = Math.max(0, parseInt(v.anakL, 10) || 0), Pn = Math.max(0, parseInt(v.anakP, 10) || 0);
      const anakAda = L + Pn > 0;
      const parts = []; let total = 0; const add = (n, f, why) => { parts.push({ n, f, why }); total += f; };
      if (v.pasangan === 'suami') add('Suami', anakAda ? 1 / 4 : 1 / 2, anakAda ? '1/4 karena ada anak' : '1/2 karena tidak ada anak');
      if (v.pasangan === 'istri') add('Istri', anakAda ? 1 / 8 : 1 / 4, anakAda ? '1/8 karena ada anak' : '1/4 karena tidak ada anak');
      if (v.ibu === 'ada') add('Ibu', anakAda ? 1 / 6 : 1 / 3, anakAda ? '1/6 karena ada anak' : '1/3 karena tidak ada anak');
      if (v.ayah === 'ada') add('Ayah', anakAda ? 1 / 6 : 0, anakAda ? '1/6 karena ada anak' : 'sisa (asabah)');
      if (anakAda) {
        const sisa = Math.max(0, 1 - total);
        const unit = sisa / (L * 2 + Pn);
        if (L) add(L + ' anak laki-laki', unit * 2 * L, 'sisa dibagi 2:1, tiap anak laki 2 bagian');
        if (Pn) add(Pn + ' anak perempuan', unit * Pn, 'sisa dibagi 2:1, tiap anak perempuan 1 bagian');
      } else if (v.ayah === 'ada') {
        const sisa = Math.max(0, 1 - total);
        add('Ayah (sisa)', sisa, 'asabah, ambil sisa setelah bagian tetap');
      } else {
        const sisa = Math.max(0, 1 - total);
        if (sisa > 0.0001) add('Sisa (radd/ahli waris lain)', sisa, 'tidak ada anak & ayah — sisa untuk radd atau ahli waris lain (saudara/kakek)');
      }
      const scale = total > 1 ? 1 / total : 1;
      const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
      const lines = parts.map(p => '• ' + p.n + ': ' + (Math.round(p.f * scale * 10000) / 100) + '% = ' + rp(H * p.f * scale) + '  (' + p.why + ')');
      return { type: 'text', note: total > 1 ? 'Total bagian di atas 1 → di-aul (dibagi proporsional).' : 'Versi ringkas: belum menghitung kakek/nenek, saudara, wasiat, hibah, dan kasus khusus lain.', text: 'Total harta: ' + rp(H) + '\n\n' + lines.join('\n') };
    }
  });

  /* ---------- prompt library ---------- */
  const PROMPTS = [
    ['Coding', [['Debug error', 'Aku punya error ini: [tempel pesan error]. Kodenya: [tempel kode]. Jelaskan penyebabnya, tunjukkan baris yang salah, lalu kasih perbaikan paling minimal.'], ['Review kode', 'Review kode ini dari sisi bug, keamanan, dan keterbacaan. Kasih daftar perbaikan urut prioritas: [tempel kode]'], ['Bikin fungsi', 'Buat fungsi [bahasa] untuk [tugas]. Sertakan contoh pemakaian dan kasus tepi yang ditangani.']]],
    ['Tulis', [['Caption sosmed', 'Buat 5 caption [platform] untuk [topik], gaya santai, maksimal 2 kalimat, ada hook di awal.'], ['Rapikan tulisan', 'Rapikan teks ini tanpa mengubah arti: [tempel teks]. Perbaiki ejaan, tanda baca, dan alurnya.'], ['Ide konten', 'Kasih 10 ide konten [niche] yang belum banyak dipakai, masing-masing 1 kalimat hook + alasan kenapa menarik.']]],
    ['Belajar', [['Jelasin simpel', 'Jelaskan [konsep] seperti ngobrol ke teman yang baru mulai. Pakai analogi sehari-hari, lalu kasih 1 contoh salah dan 1 contoh benar.'], ['Rencana belajar', 'Bikin rencana belajar [topik] 14 hari, 30 menit sehari, dengan target harian yang bisa dicek.']]],
    ['Bisnis', [['Riset kompetitor', 'Bandingkan [produk A] dan [produk B]: target, harga, kelebihan, kekurangan, dan posisi jual masing-masing.']]],
    ['Desain', [['Brief desain', 'Tulis brief desain untuk [produk]: tujuan, audiens, pesan utama, gaya visual, dan 3 elemen wajib.']]]
  ];
  R.push({
    id: 'promptlib', cat: 'produktif', name: 'Prompt Library', desc: 'Kumpulan template prompt siap tempel buat AI — tinggal salin dan isi.', icon: '📚', local: true, live: true,
    fields: [],
    run: () => ({
      type: 'live', mount(host) {
        host.innerHTML = PROMPTS.map(g => '<div class="pl-group"><h4>' + g[0] + '</h4>' + g[1].map(p =>
          '<div class="pl-item"><div class="pl-top"><b>' + p[0] + '</b><button class="btn sm" type="button" data-pl="' + encodeURIComponent(p[1]) + '">Salin</button></div><p>' + p[1] + '</p></div>').join('') + '</div>').join('');
        host.addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) copyText(decodeURIComponent(b.dataset.pl), 'Prompt disalin'); });
      }
    })
  });

  /* ---------- OCR (Tesseract dimuat pas dipakai) ---------- */
  function loadScript(src) {
    return new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = src; s.async = true;
      s.onload = () => ok(); s.onerror = () => no(new Error('Gagal memuat ' + src));
      document.head.appendChild(s);
    });
  }
  R.push({
    id: 'ocr', cat: 'gambar', name: 'Baca Teks dari Gambar (OCR)', desc: 'Foto dokumen/brosur → jadi teks yang bisa disalin. Mesin OCR dimuat cuma pas dipakai.', icon: '🔍', local: false,
    fields: [
      { k: 'img', type: 'image', label: 'Gambar' },
      { k: 'lang', type: 'select', label: 'Bahasa', opts: [['ind', 'Indonesia'], ['eng', 'Inggris'], ['ind+eng', 'Indonesia + Inggris']], def: 'ind' }
    ],
    run: async (v, t) => {
      if (!window.Tesseract) {
        if (!t._ocrLoading) t._ocrLoading = loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
        await t._ocrLoading;
      }
      const worker = await window.Tesseract.createWorker(v.lang);
      try {
        const { data } = await worker.recognize(v.img);
        const text = (data.text || '').trim();
        if (!text) throw new Error('Nggak ada teks yang kebaca. Coba foto yang lebih terang dan tegak.');
        return { type: 'text', text, note: 'Keyakinan rata-rata: ' + Math.round(data.confidence || 0) + '%' };
      } finally { await worker.terminate(); }
    }
  });

  /* ---------- QR generator offline (lib vendor dimuat pas dipakai) ---------- */
  let qrReady = null;
  function loadQrLib() {
    if (window.qrcode) return Promise.resolve();
    if (!qrReady) qrReady = loadScript('vendor/qrcode.js').then(() => { if (!window.qrcode) throw new Error('Pustaka QR gagal dimuat'); });
    return qrReady;
  }
  function qrSvg(text, ecc, cell) {
    const q = window.qrcode(0, ecc || 'M');
    q.addData(String(text)); q.make();
    return q.createSvgTag({ cellSize: cell || 6, margin: 4 * (cell || 6), scalable: true });
  }
  R.push({
    id: 'qroff', cat: 'gambar', name: 'QR Generator Offline', desc: 'Bikin QR dari teks/link tanpa internet. SVG tajam, bisa diunduh.', icon: '▦', local: true,
    fields: [
      { k: 'teks', type: 'textarea', label: 'Isi QR (teks/link)', rows: 3, def: 'https://example.com' },
      { k: 'ecc', type: 'select', label: 'Koreksi error', opts: [['L', 'L (paling ringkas)'], ['M', 'M (standar)'], ['Q', 'Q (tahan rusak)'], ['H', 'H (paling tahan)']], def: 'M' }
    ],
    run: async v => {
      await loadQrLib();
      const svg = qrSvg(v.teks, v.ecc, 8);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      return { type: 'image', url: URL.createObjectURL(blob), caption: 'QR untuk: ' + v.teks.slice(0, 60) + (v.teks.length > 60 ? '…' : '') };
    }
  });

  /* ---------- bundel: link WA + QR + format pesan ---------- */
  R.push({
    id: 'bundel', cat: 'produktif', name: 'Bundel: Link WA + QR', desc: 'Sekali isi: langsung dapat link wa.me siap klik, QR-nya, dan teks pesan rapi.', icon: '📦', local: true, live: true,
    fields: [],
    run: () => ({ type: 'live', mount(host) {
      host.innerHTML = '<div class="fld"><span>Toko / nama</span><input id="bdNama" placeholder="Warung Rives"></div>' +
        '<div class="fld"><span>Nomor WA (08… atau 62…)</span><input id="bdNo" inputmode="numeric" placeholder="08123456789"></div>' +
        '<div class="fld"><span>Pesan</span><textarea id="bdPesan" rows="3" placeholder="Halo kak, mau order…"></textarea></div>' +
        '<div class="fld"><span>Harga / info (opsional)</span><input id="bdHarga" placeholder="Rp 25.000"></div>' +
        '<button class="btn solid" type="button" id="bdGo">Bikin link + QR</button><div id="bdOut" style="margin-top:12px"></div>';
      const G = id => host.querySelector('#' + id);
      G('bdGo').onclick = async () => {
        let no = G('bdNo').value.replace(/\D/g, '');
        if (!no) { toast('Isi nomor WA dulu', 'warn'); return; }
        if (no.startsWith('0')) no = '62' + no.slice(1);
        const nama = G('bdNama').value.trim() || 'Toko';
        const pesan = G('bdPesan').value.trim() || 'Halo, aku mau tanya-tanya dulu ya.';
        const harga = G('bdHarga').value.trim();
        const text = 'Halo *' + nama + '* 👋\n' + pesan + (harga ? '\n\n💰 ' + harga : '');
        const link = 'https://wa.me/' + no + '?text=' + encodeURIComponent(text);
        try {
          await loadQrLib();
          const svg = qrSvg(link, 'M', 7);
          G('bdOut').innerHTML = '<div class="out-text" style="white-space:pre-wrap">' + text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</div>' +
            '<div class="out-actions"><button class="btn solid" data-b="link">Salin link WA</button><button class="btn" data-b="text">Salin pesan</button><a class="btn" href="' + link + '" target="_blank" rel="noopener">Buka WA</a></div>' +
            '<div class="bd-qr" style="background:#fff;padding:10px;border-radius:14px;margin-top:10px;max-width:240px">' + svg + '</div>';
          G('bdOut').querySelectorAll('[data-b]').forEach(b => b.onclick = () => copyText(b.dataset.b === 'link' ? link : text, b.dataset.b === 'link' ? 'Link WA disalin' : 'Pesan disalin'));
        } catch (e) { toast(e.message, 'err'); }
      };
    } })
  });

  /* ---------- TTS ke MP3 (via /api/tts) ---------- */
  add({
    id: 'ttsmp3', cat: 'teks', name: 'TTS ke MP3', desc: 'Ubah teks jadi file MP3 yang bisa diunduh (server TTS, tanpa API key).',
    icon: '🎙️', fields: [
      { k: 'v', type: 'textarea', label: 'Teks (maks 190 karakter)', ph: 'Halo, ini pesan suara dari Whor\'Rives…', rows: 4 },
      { k: 'tl', label: 'Bahasa', type: 'select', opts: [['id', 'Indonesia'], ['jv', 'Jawa'], ['su', 'Sunda'], ['en', 'English']], def: 'id' }
    ],
    run: ({ v, tl }) => {
      const q = String(v || '').trim();
      if (!q) throw new Error('Tulis teksnya dulu');
      if (q.length > 190) throw new Error('Maksimal 190 karakter — pecah jadi beberapa bagian');
      const lang = ['id', 'jv', 'su', 'en'].includes(tl) ? tl : 'id';
      return {
        type: 'media', title: 'Hasil TTS', sub: q.slice(0, 40) + (q.length > 40 ? '…' : ''),
        items: [{ kind: 'audio', url: '/api/tts?tl=' + lang + '&q=' + encodeURIComponent(q), name: 'tts-' + lang + '.mp3', label: 'Audio MP3', direct: true }]
      };
    }
  });

  window.WR_EXTRA = R;
})();
