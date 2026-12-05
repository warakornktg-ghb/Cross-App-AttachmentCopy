(function (PLUGIN_ID) {
  'use strict';

  var cfg = null;
  try { cfg = JSON.parse(kintone.plugin.app.getConfig(PLUGIN_ID).settings || ''); } catch (e) { cfg = null; }
  if (!cfg || !cfg.keyField || !cfg.sourceApp || !cfg.sourceKeyField || !cfg.sourceFileField || !cfg.destFileField) { return; }
  if (cfg.trigger === 'button' && !cfg.spaceId) { return; }

  /* ---------- text (th / en) ---------- */
  var TXT = {
    th: {
      working: 'กำลังดึงไฟล์จากแอพต้นทาง...',
      noKey: 'ยังไม่มีค่า Key (field {0}) กรุณาเลือกหรือกรอกก่อน',
      noRecord: 'ไม่พบ record ในแอพต้นทางที่มี Key = "{0}"',
      noFiles: 'พบ record ต้นทางแล้ว แต่ไม่มีไฟล์แนบที่ตรงกับชนิดไฟล์ที่ตั้งไว้',
      ready: 'เตรียมไฟล์ {0} ไฟล์แล้ว (จาก {1} record) ไฟล์จะแนบเข้า record นี้เมื่อกด "บันทึก"',
      attached: 'แนบไฟล์ {0} ไฟล์เรียบร้อยแล้ว',
      attachFail: 'บันทึก record แล้ว แต่แนบไฟล์ไม่สำเร็จ: {0}',
      keyChanged: 'ค่า Key เปลี่ยนไปหลังเตรียมไฟล์ จึงไม่ได้แนบไฟล์ กรุณาดึงไฟล์ใหม่',
      noId: 'บันทึก record แล้ว แต่หา Record ID ไม่เจอ จึงแนบไฟล์ไม่ได้',
      noSpace: 'ไม่พบ Blank space ที่มี Element ID "{0}" ในฟอร์ม กรุณาตรวจการตั้งค่า Plugin',
      defaultBtn: 'ดึงไฟล์จากแอพต้นทาง',
      btnReady: 'เตรียมไฟล์แล้ว ✓ (กดบันทึก)',
      dlFail: 'ดาวน์โหลดไฟล์ "{0}" ไม่สำเร็จ ({1})',
      ulFail: 'อัปโหลดไฟล์ "{0}" ไม่สำเร็จ ({1})',
      failed: 'ดึงไฟล์ไม่สำเร็จ: {0}',
      instantOk: 'ใส่ไฟล์ {0} ไฟล์ลงในช่องแล้ว (จาก {1} record) ตรวจดูได้เลย แล้วกด "บันทึก"',
      instantFail: 'ใส่ไฟล์ลงในช่องทันทีไม่สำเร็จ จึงใช้วิธีแนบหลังกดบันทึกแทน',
      btnInstant: 'ใส่ไฟล์ในช่องแล้ว ✓'
    },
    en: {
      working: 'Fetching files from the source app...',
      noKey: 'The key value is empty (field {0}). Please select or enter it first.',
      noRecord: 'No record with Key = "{0}" was found in the source app.',
      noFiles: 'The source record was found, but it has no attachments of the selected file type.',
      ready: '{0} file(s) ready (from {1} record(s)). They will be attached to this record when you click Save.',
      attached: '{0} file(s) attached.',
      attachFail: 'The record was saved, but attaching the files failed: {0}',
      keyChanged: 'The key changed after the files were prepared, so nothing was attached. Please fetch the files again.',
      noId: 'The record was saved, but its Record ID was not found, so the files could not be attached.',
      noSpace: 'Blank space with Element ID "{0}" was not found on the form. Please check the plug-in settings.',
      defaultBtn: 'Fetch files from source app',
      btnReady: 'Files ready ✓ (click Save)',
      dlFail: 'Could not download "{0}" ({1})',
      ulFail: 'Could not upload "{0}" ({1})',
      failed: 'Could not fetch the files: {0}',
      instantOk: '{0} file(s) were put into the field (from {1} record(s)). Please check them, then click Save.',
      instantFail: 'Could not put the files into the field right away, so they will be attached after you click Save.',
      btnInstant: 'Files in field ✓'
    }
  };
  var LANG = (kintone.getLoginUser().language === 'th') ? 'th' : 'en';
  function t(key) {
    var s = (TXT[LANG][key] || TXT.en[key] || key);
    var args = arguments;
    return s.replace(/\{(\d)\}/g, function (m, i) { return String(args[Number(i) + 1]); });
  }
  function errText(e) { return e && e.message ? e.message : String(e); }

  /* ---------- toast ---------- */
  function removeToast(el) { if (el && el.parentNode) { el.parentNode.removeChild(el); } }
  function toast(msg, type, sticky) {
    var box = document.getElementById('xfc-toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'xfc-toasts';
      document.body.appendChild(box);
    }
    var el = document.createElement('div');
    el.className = 'xfc-toast xfc-' + (type || 'info');
    el.textContent = msg;
    el.addEventListener('click', function () { removeToast(el); });
    box.appendChild(el);
    if (!sticky) { setTimeout(function () { removeToast(el); }, type === 'err' ? 12000 : 6000); }
    return el;
  }

  /* ---------- helpers ---------- */
  var BTN_ID = 'xfc-button';
  var PDF_RE = /\.pdf$/i;
  var IMG_RE = /\.(png|jpe?g|gif|webp|bmp|tiff?)$/i;
  var state = { pending: null, inflight: null, runSeq: 0, autoKey: '' };

  function allowed(name) {
    var n = name || '';
    if (cfg.fileTypes === 'pdf') { return PDF_RE.test(n); }
    if (cfg.fileTypes === 'pdfimg') { return PDF_RE.test(n) || IMG_RE.test(n); }
    return true;
  }
  function keyOf(record) {
    var f = record[cfg.keyField];
    return f && f.value !== undefined && f.value !== null ? String(f.value).trim() : '';
  }
  function destHasFiles(record) {
    var f = record[cfg.destFileField];
    return !!(f && f.value && f.value.length);
  }
  function buildQuery(value) {
    var numeric = cfg.keyType === 'NUMBER' && /^-?\d+(\.\d+)?$/.test(value);
    var rhs = numeric ? value : '"' + value.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
    return cfg.sourceKeyField + ' = ' + rhs + ' limit 100';
  }

  /* ---------- source records / files ---------- */
  function fetchSourceFiles(value) {
    return kintone.api(kintone.api.url('/k/v1/records.json', true), 'GET', {
      app: cfg.sourceApp,
      query: buildQuery(value),
      fields: [cfg.sourceFileField]
    }).then(function (res) {
      var files = [];
      var records = res.records || [];
      records.forEach(function (rec) {
        var f = rec[cfg.sourceFileField];
        ((f && f.value) || []).forEach(function (x) { if (allowed(x.name)) { files.push(x); } });
      });
      return { files: files, records: records.length };
    });
  }

  function downloadFile(file) {
    var url = kintone.api.url('/k/v1/file.json', true) + '?fileKey=' + encodeURIComponent(file.fileKey);
    return fetch(url, { method: 'GET', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) {
        if (!r.ok) { throw new Error(t('dlFail', file.name, 'HTTP ' + r.status)); }
        return r.blob();
      }, function (e) { throw new Error(t('dlFail', file.name, errText(e))); });
  }

  function uploadFile(blob, file) {
    var fd = new FormData();
    fd.append('__REQUEST_TOKEN__', kintone.getRequestToken());
    fd.append('file', new Blob([blob], { type: file.contentType || blob.type || 'application/octet-stream' }), file.name);
    return fetch(kintone.api.url('/k/v1/file.json', true), {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      body: fd
    }).then(function (r) {
      if (!r.ok) { throw new Error(t('ulFail', file.name, 'HTTP ' + r.status)); }
      return r.json();
    }, function (e) { throw new Error(t('ulFail', file.name, errText(e))); })
      .then(function (j) { return j.fileKey; });
  }

  // one file at a time (gentler on the server and keeps the original order)
  function downloadAll(files) {
    var out = [];
    return files.reduce(function (chain, file) {
      return chain.then(function () {
        return downloadFile(file).then(function (blob) {
          out.push({ name: file.name, type: file.contentType || blob.type || 'application/octet-stream', blob: blob });
        });
      });
    }, Promise.resolve()).then(function () { return out; });
  }

  function uploadAll(items) {
    var out = [];
    return items.reduce(function (chain, it) {
      return chain.then(function () {
        return uploadFile(it.blob, { name: it.name, contentType: it.type })
          .then(function (fileKey) { out.push({ fileKey: fileKey, name: it.name }); });
      });
    }, Promise.resolve()).then(function () { return out; });
  }

  /* ---------- put files into the field right away (unofficial, DOM based) ----------
     Kintone does not allow code to write an attachment field before Save, so we
     do what a user does: hand the files to the field's own file input. If that
     does not work, the caller falls back to attaching after Save. */
  function waitFor(fn, timeout, interval) {
    return new Promise(function (resolve) {
      var started = Date.now();
      (function tick() {
        var r = null;
        try { r = fn(); } catch (e) { r = null; }
        if (r) { resolve(r); return; }
        if (Date.now() - started >= timeout) { resolve(null); return; }
        setTimeout(tick, interval || 200);
      })();
    });
  }

  function findTarget() {
    var id = cfg.destFieldId;
    if (!id) { return null; }
    var sels = ['.value-' + id, '.field-' + id];
    for (var i = 0; i < sels.length; i++) {
      var root = document.querySelector(sels[i]);
      if (root) { return { root: root, input: root.querySelector('input[type="file"]') }; }
    }
    return null;
  }

  function clearDest() {
    var rec = kintone.app.record.get();
    if (rec.record[cfg.destFileField]) {
      rec.record[cfg.destFileField].value = [];
      kintone.app.record.set(rec);
    }
  }

  function dispatchFiles(target, items) {
    var dt = new DataTransfer();
    items.forEach(function (it) { dt.items.add(new File([it.blob], it.name, { type: it.type })); });
    if (target.input) {
      target.input.files = dt.files;
      target.input.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      ['dragenter', 'dragover', 'drop'].forEach(function (type) {
        target.root.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
      });
    }
  }

  function tryInstant(items) {
    try {
      if (destHasFiles(kintone.app.record.get().record)) { clearDest(); }   // "replace" behaviour
    } catch (e) { return Promise.resolve(false); }
    return waitFor(findTarget, 5000).then(function (target) {
      if (!target) { return false; }
      try { dispatchFiles(target, items); } catch (e) { console.warn('Cross-App Attachment Copy: instant attach failed', e); return false; }
      // success = every file name is now visible in the field
      return waitFor(function () {
        var tg = findTarget();
        return tg && items.every(function (it) { return tg.root.textContent.indexOf(it.name) !== -1; });
      }, 10000).then(function (ok) { return !!ok; });
    });
  }

  /* ---------- button ---------- */
  function getButton() { return document.getElementById(BTN_ID); }
  function setBusy(busy) {
    var b = getButton();
    if (b) { b.disabled = !!busy; }
  }
  function setDone(mode) {   // false | 'pending' | 'instant'
    var b = getButton();
    if (!b) { return; }
    b.textContent = mode === 'instant' ? t('btnInstant') : (mode ? t('btnReady') : (cfg.buttonLabel || t('defaultBtn')));
    b.className = 'xfc-btn' + (mode ? ' xfc-done' : '');
  }
  function mountButton() {
    var space = kintone.app.record.getSpaceElement(cfg.spaceId);
    if (!space) { toast(t('noSpace', cfg.spaceId), 'err'); return; }
    var b = getButton();
    if (!b) {
      b = document.createElement('button');
      b.id = BTN_ID;
      b.type = 'button';
      b.addEventListener('click', function () {
        var key = keyOf(kintone.app.record.get().record);
        if (!key) { toast(t('noKey', cfg.keyField), 'err'); return; }
        run(key);
      });
    }
    if (b.parentNode !== space) { space.appendChild(b); }
    setDone(false);
  }

  /* ---------- main action ---------- */
  function run(value) {
    var mySeq = ++state.runSeq;
    var wait = toast(t('working'), 'info', true);
    var useInstant = !!(cfg.instant && cfg.destFieldId);
    setBusy(true);
    state.pending = null;
    setDone(false);
    var p = fetchSourceFiles(value).then(function (res) {
      if (!res.records) { throw new Error(t('noRecord', value)); }
      if (!res.files.length) { throw new Error(t('noFiles')); }
      return downloadAll(res.files).then(function (items) { return { items: items, records: res.records }; });
    }).then(function (res) {
      if (mySeq !== state.runSeq) { return; }
      return (useInstant ? tryInstant(res.items) : Promise.resolve(false)).then(function (ok) {
        if (mySeq !== state.runSeq) { return; }
        if (ok) {
          state.pending = null;
          setDone('instant');
          toast(t('instantOk', res.items.length, res.records), 'ok');
          return;
        }
        // fallback: upload now, attach after Save
        return uploadAll(res.items).then(function (keys) {
          if (mySeq !== state.runSeq) { return; }
          state.pending = { key: value, files: keys };
          setDone('pending');
          toast((useInstant ? t('instantFail') + ' ' : '') + t('ready', keys.length, res.records), useInstant ? 'info' : 'ok');
        });
      });
    }).catch(function (e) {
      if (mySeq !== state.runSeq) { return; }
      state.pending = null;
      console.error('Cross-App Attachment Copy:', e);
      toast(t('failed', errText(e)), 'err');
    }).then(function () {
      removeToast(wait);
      if (mySeq === state.runSeq) { setBusy(false); }
    });
    state.inflight = p;
    return p;
  }

  /* ---------- events ---------- */
  // auto mode: fill an EMPTY attachment field once per key (never overwrite existing files)
  function autoCheck(record) {
    if (cfg.trigger !== 'auto') { return; }
    var key = keyOf(record);
    if (!key || key === state.autoKey || destHasFiles(record)) { return; }
    state.autoKey = key;
    run(key);
  }
  function autoCheckLater() {
    try { autoCheck(kintone.app.record.get().record); } catch (e) { /* left the page */ }
  }

  kintone.events.on(['app.record.create.show', 'app.record.edit.show'], function (event) {
    state.pending = null;
    state.inflight = null;
    state.runSeq++;
    state.autoKey = '';
    if (cfg.trigger === 'button') {
      mountButton();
    } else {
      autoCheck(event.record);
      // another script may fill the key (e.g. a "Create" button) a moment after the screen opens
      setTimeout(autoCheckLater, 700);
      setTimeout(autoCheckLater, 2000);
    }
    return event;
  });

  if (cfg.trigger === 'auto') {
    var timer = null;
    kintone.events.on([
      'app.record.create.change.' + cfg.keyField,
      'app.record.edit.change.' + cfg.keyField
    ], function (event) {
      var key = keyOf(event.record);
      clearTimeout(timer);
      if (!key) { state.pending = null; state.runSeq++; state.autoKey = ''; return event; }
      if (key === state.autoKey) { return event; }
      state.autoKey = key;
      timer = setTimeout(function () { run(key); }, 400);
      return event;
    });
  }

  // do not let Save finish while files are still being prepared
  kintone.events.on(['app.record.create.submit', 'app.record.edit.submit'], function (event) {
    if (state.inflight) { return state.inflight.then(function () { return event; }); }
    return event;
  });

  // after Save: attach the prepared files with the REST API
  // (attachment fields cannot be written through the event object)
  kintone.events.on(['app.record.create.submit.success', 'app.record.edit.submit.success'], function (event) {
    var p = state.pending;
    if (!p) { return event; }
    if (keyOf(event.record) !== p.key) {
      state.pending = null;
      toast(t('keyChanged'), 'err');
      return event;
    }
    var recordId = event.recordId || (event.record.$id && event.record.$id.value);
    if (!recordId) {
      state.pending = null;
      toast(t('noId'), 'err', true);
      return event;
    }
    var body = { app: kintone.app.getId(), id: recordId, record: {} };
    body.record[cfg.destFileField] = {
      value: p.files.map(function (f) { return { fileKey: f.fileKey }; })
    };
    return kintone.api(kintone.api.url('/k/v1/record.json', true), 'PUT', body).then(function () {
      state.pending = null;
      toast(t('attached', p.files.length), 'ok');
      return event;
    }).catch(function (e) {
      console.error('Cross-App Attachment Copy:', e);
      toast(t('attachFail', errText(e)), 'err', true);
      return event;
    });
  });
})(kintone.$PLUGIN_ID);
