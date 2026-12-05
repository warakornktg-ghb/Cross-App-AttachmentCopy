(function (PLUGIN_ID) {
  'use strict';

  /* ---------- text (th / en) ---------- */
  var TXT = {
    th: {
      title: 'Cross-App Attachment Copy',
      lead: 'ดึงไฟล์แนบจาก record ในแอพอื่น มาใส่ในช่องไฟล์แนบของ record นี้ (ตั้งค่าที่แอพปลายทางเท่านั้น)',
      s1: '1. Key ที่ใช้อ้างอิง record ต้นทาง',
      keyField: 'Field Key ในแอพนี้',
      keyHint: 'เลือก Lookup (แนะนำ) หรือ ข้อความบรรทัดเดียว/ตัวเลข ที่มีค่าตรงกับ Key ในแอพต้นทาง',
      srcApp: 'App ID ของแอพต้นทาง',
      srcKey: 'Field Key ในแอพต้นทาง (field code)',
      s2: '2. ไฟล์แนบ',
      srcFile: 'Field ไฟล์แนบในแอพต้นทาง (field code)',
      srcNote: 'ถ้ามีสิทธิ์จัดการแอพต้นทาง จะมีรายการให้เลือก ถ้าไม่มี พิมพ์ field code เองได้',
      destFile: 'Field ไฟล์แนบในแอพนี้ (ปลายทาง)',
      fileTypes: 'ชนิดไฟล์ที่ดึง',
      typeAll: 'ทุกชนิดไฟล์',
      typePdf: 'เฉพาะ PDF',
      typePdfImg: 'PDF และรูปภาพ',
      s3: '3. วิธีเริ่มดึงไฟล์',
      trgButton: 'กดปุ่ม (วางปุ่มใน Blank space)',
      trgAuto: 'อัตโนมัติ (เมื่อเปิดหน้า สร้าง/แก้ไข record และเมื่อค่า Key เปลี่ยน)',
      space: 'Blank space ที่จะวางปุ่ม',
      btnLabel: 'ข้อความบนปุ่ม',
      autoNote: 'โหมดอัตโนมัติ:\n• เปิดหน้า record: ดึงไฟล์เฉพาะเมื่อช่องปลายทางยังว่าง (ไม่ทับไฟล์เดิม)\n• เมื่อเปลี่ยนค่า Key: ดึงไฟล์ใหม่ตาม Key และแทนที่ไฟล์เดิม',
      instant: 'แสดงไฟล์ในช่องทันที (ไม่ต้องรอกดบันทึก)',
      instantHint: 'จำลองการเลือกไฟล์ในช่องไฟล์แนบให้เอง (วิธีทดลอง) ถ้าทำไม่ได้ ระบบจะแนบไฟล์หลังกดบันทึกแทนโดยอัตโนมัติ',
      save: 'บันทึก',
      cancel: 'ยกเลิก',
      none: '(เลือก)',
      lookupTag: ' 🔍 Lookup',
      lookupInfo: 'ตรวจพบ Lookup: ดึงจากแอพ {0} (#{1}) โดยจับคู่กับ field "{2}" ไม่ต้องกรอกเพิ่ม',
      srcLoadFail: 'โหลดรายการ field ของแอพต้นทางไม่ได้ (ต้องมีสิทธิ์จัดการแอพนั้น) กรุณาพิมพ์ field code เอง',
      noSpaces: 'ยังไม่มี Blank space ในฟอร์ม: ไปที่ Form settings ลาก "Blank space" มาวาง ตั้ง Element ID แล้วกด Save form จากนั้นเปิดหน้านี้ใหม่',
      spaceHint: 'ลิสต์นี้มาจาก Blank space ที่ตั้ง Element ID ไว้ในฟอร์มของแอพนี้',
      eKey: 'กรุณาเลือก Field Key',
      eSrcApp: 'กรุณากรอก App ID ของแอพต้นทาง',
      eSrcKey: 'กรุณากรอก Field Key ของแอพต้นทาง',
      eSrcFile: 'กรุณากรอก Field ไฟล์แนบของแอพต้นทาง',
      eDest: 'กรุณาเลือก Field ไฟล์แนบปลายทาง',
      eSpace: 'กรุณาเลือก Blank space สำหรับวางปุ่ม',
      eLoad: 'อ่านโครงสร้างฟอร์มไม่สำเร็จ: '
    },
    en: {
      title: 'Cross-App Attachment Copy',
      lead: "Copy attachments from a record in another app into this record's attachment field (configure in the destination app only).",
      s1: '1. Key used to find the source record',
      keyField: 'Key field in this app',
      keyHint: 'Choose a Lookup field (recommended) or a single-line text / number field whose value matches the key in the source app.',
      srcApp: 'Source app ID',
      srcKey: 'Key field in the source app (field code)',
      s2: '2. Attachments',
      srcFile: 'Attachment field in the source app (field code)',
      srcNote: 'If you can manage the source app, a list is offered. Otherwise type the field code.',
      destFile: 'Attachment field in this app (destination)',
      fileTypes: 'File types to copy',
      typeAll: 'All file types',
      typePdf: 'PDF only',
      typePdfImg: 'PDF and images',
      s3: '3. How to start',
      trgButton: 'Button (placed in a Blank space)',
      trgAuto: 'Automatic (when the create/edit screen opens and when the key changes)',
      space: 'Blank space for the button',
      btnLabel: 'Button text',
      autoNote: 'Automatic mode:\n• Screen opens: files are fetched only if the destination field is empty (existing files are never overwritten)\n• Key changes: files for the new key are fetched and replace the existing ones',
      instant: 'Show the files in the field right away (no need to save first)',
      instantHint: 'Simulates choosing the files in the attachment field (experimental). If that fails, the files are attached after you click Save instead.',
      save: 'Save',
      cancel: 'Cancel',
      none: '(select)',
      lookupTag: ' 🔍 Lookup',
      lookupInfo: 'Lookup detected: copying from app {0} (#{1}), matched on field "{2}". Nothing else to enter.',
      srcLoadFail: 'Could not load the source app fields (app management permission is required). Please type the field codes.',
      noSpaces: 'There is no Blank space on the form. In Form settings, drag a "Blank space" onto the form, set its Element ID, click Save form, then reopen this page.',
      spaceHint: 'Lists the Blank spaces with an Element ID on this app form.',
      eKey: 'Please select the key field.',
      eSrcApp: 'Please enter the source app ID.',
      eSrcKey: 'Please enter the key field of the source app.',
      eSrcFile: 'Please enter the attachment field of the source app.',
      eDest: 'Please select the destination attachment field.',
      eSpace: 'Please select a Blank space for the button.',
      eLoad: 'Could not read the form: '
    }
  };
  var LANG = 'th';   // settings page is always shown in Thai
  function t(key) {
    var s = TXT[LANG][key] || TXT.en[key] || key;
    var args = arguments;
    return s.replace(/\{(\d)\}/g, function (m, i) { return String(args[Number(i) + 1]); });
  }
  function $(id) { return document.getElementById(id); }

  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
    el.textContent = t(el.getAttribute('data-t'));
  });

  /* ---------- state ---------- */
  var saved = null;
  try { saved = JSON.parse(kintone.plugin.app.getConfig(PLUGIN_ID).settings || ''); } catch (e) { saved = null; }
  var props = {};          // this app's fields
  var srcProps = null;     // source app's fields (null = could not load)
  var loadedSrcApp = '';
  var KEY_TYPES = ['SINGLE_LINE_TEXT', 'NUMBER'];

  function showError(msg) {
    var el = $('xfc-error');
    el.textContent = msg || '';
    el.hidden = !msg;
  }
  function api(path, params) {
    return kintone.api(kintone.api.url(path, true), 'GET', params);
  }
  function option(value, text) {
    var o = document.createElement('option');
    o.value = value;
    o.textContent = text;
    return o;
  }

  /* ---------- this app ---------- */
  function fillKeySelect() {
    var sel = $('xfc-key');
    sel.innerHTML = '';
    sel.appendChild(option('', t('none')));
    var codes = Object.keys(props).filter(function (c) { return KEY_TYPES.indexOf(props[c].type) !== -1; });
    codes.sort(function (a, b) { return (props[b].lookup ? 1 : 0) - (props[a].lookup ? 1 : 0); });
    codes.forEach(function (c) {
      var p = props[c];
      sel.appendChild(option(c, (p.label || c) + '  [' + c + ']' + (p.lookup ? t('lookupTag') : '')));
    });
    if (saved && saved.keyField) { sel.value = saved.keyField; }
    else if (codes.length && props[codes[0]].lookup) { sel.value = codes[0]; }
  }

  function fillDestSelect() {
    var sel = $('xfc-dest');
    sel.innerHTML = '';
    sel.appendChild(option('', t('none')));
    Object.keys(props).forEach(function (c) {
      if (props[c].type === 'FILE') { sel.appendChild(option(c, (props[c].label || c) + '  [' + c + ']')); }
    });
    if (saved && saved.destFileField) { sel.value = saved.destFileField; }
  }

  function collectSpacers(layout, out) {
    (layout || []).forEach(function (row) {
      if (row.type === 'ROW') {
        (row.fields || []).forEach(function (f) { if (f.type === 'SPACER' && f.elementId) { out.push(f.elementId); } });
      } else if (row.type === 'GROUP') {
        collectSpacers(row.layout, out);
      }
    });
    return out;
  }

  function fillSpaceSelect(ids) {
    var sel = $('xfc-space');
    sel.innerHTML = '';
    sel.appendChild(option('', t('none')));
    if (saved && saved.spaceId && ids.indexOf(saved.spaceId) === -1) { ids.push(saved.spaceId); }
    ids.forEach(function (id) { sel.appendChild(option(id, id)); });
    if (saved && saved.spaceId) { sel.value = saved.spaceId; }
    $('xfc-space-note').textContent = ids.length ? t('spaceHint') : t('noSpaces');
  }

  /* ---------- source app ---------- */
  function fillDatalist(id, defs, filter) {
    var list = $(id);
    list.innerHTML = '';
    Object.keys(defs || {}).forEach(function (c) {
      if (filter && !filter(defs[c])) { return; }
      var o = document.createElement('option');
      o.value = c;
      o.label = defs[c].label || c;
      list.appendChild(o);
    });
  }

  function loadSource(appId) {
    appId = String(appId || '');
    if (!appId || appId === loadedSrcApp) { return; }
    loadedSrcApp = appId;
    srcProps = null;
    fillDatalist('xfc-dl-key', {});
    fillDatalist('xfc-dl-file', {});
    $('xfc-src-note').textContent = t('srcNote');
    api('/k/v1/app/form/fields.json', { app: appId }).then(function (r) {
      if (loadedSrcApp !== appId) { return; }
      srcProps = r.properties || {};
      fillDatalist('xfc-dl-key', srcProps, function (d) { return KEY_TYPES.indexOf(d.type) !== -1; });
      fillDatalist('xfc-dl-file', srcProps, function (d) { return d.type === 'FILE'; });
    }).catch(function () {
      if (loadedSrcApp !== appId) { return; }
      $('xfc-src-note').textContent = t('srcLoadFail');
    });
  }

  function currentKeyProp() { return props[$('xfc-key').value]; }
  function isLookup(p) { return !!(p && p.lookup && p.lookup.relatedApp); }

  function effectiveSource() {
    var p = currentKeyProp();
    if (isLookup(p)) {
      return { app: String(p.lookup.relatedApp.app), key: p.lookup.relatedKeyField };
    }
    return { app: $('xfc-src-app').value.trim(), key: $('xfc-src-key').value.trim() };
  }

  function updateKeyUI() {
    var p = currentKeyProp();
    var lookup = isLookup(p);
    $('xfc-lookup-info').hidden = !lookup;
    $('xfc-manual').hidden = lookup || !$('xfc-key').value;
    if (lookup) {
      var appId = String(p.lookup.relatedApp.app);
      var show = function (name) {
        $('xfc-lookup-info').textContent = t('lookupInfo', name, appId, p.lookup.relatedKeyField);
      };
      show('#' + appId);
      api('/k/v1/app.json', { id: appId }).then(function (r) { if (r && r.name) { show(r.name); } }).catch(function () {});
      loadSource(appId);
    } else {
      loadSource($('xfc-src-app').value.trim());
    }
  }

  function updateTriggerUI() {
    var auto = document.querySelector('input[name="xfc-trigger"]:checked').value === 'auto';
    $('xfc-btn-opts').hidden = auto;
    $('xfc-auto-note').hidden = !auto;
  }

  /* ---------- save ---------- */
  function collect() {
    var src = effectiveSource();
    var kp = currentKeyProp();
    var keyType = kp ? kp.type : 'SINGLE_LINE_TEXT';
    if (srcProps && srcProps[src.key] && srcProps[src.key].type) { keyType = srcProps[src.key].type; }
    return {
      v: 1,
      keyField: $('xfc-key').value,
      keyType: keyType,
      sourceApp: src.app,
      sourceKeyField: src.key,
      sourceFileField: $('xfc-src-file').value.trim(),
      destFileField: $('xfc-dest').value,
      destFieldId: (props[$('xfc-dest').value] && props[$('xfc-dest').value].id) || '',
      instant: $('xfc-instant').checked,
      fileTypes: $('xfc-types').value,
      trigger: document.querySelector('input[name="xfc-trigger"]:checked').value,
      spaceId: $('xfc-space').value,
      buttonLabel: $('xfc-btn-label').value.trim()
    };
  }

  function validate(s) {
    if (!s.keyField) { return t('eKey'); }
    if (!s.sourceApp) { return t('eSrcApp'); }
    if (!s.sourceKeyField) { return t('eSrcKey'); }
    if (!s.sourceFileField) { return t('eSrcFile'); }
    if (!s.destFileField) { return t('eDest'); }
    if (s.trigger === 'button' && !s.spaceId) { return t('eSpace'); }
    return '';
  }

  function goBack() { window.location.href = '../../flow?app=' + kintone.app.getId(); }

  $('xfc-save').addEventListener('click', function () {
    showError('');
    var s = collect();
    var problem = validate(s);
    if (problem) { showError(problem); return; }
    kintone.plugin.app.setConfig({ settings: JSON.stringify(s) }, goBack);
  });
  $('xfc-cancel').addEventListener('click', goBack);
  $('xfc-key').addEventListener('change', updateKeyUI);
  $('xfc-src-app').addEventListener('change', function () { loadSource($('xfc-src-app').value.trim()); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="xfc-trigger"]'), function (r) {
    r.addEventListener('change', updateTriggerUI);
  });

  /* ---------- init ---------- */
  if (saved) {
    $('xfc-src-app').value = saved.sourceApp || '';
    $('xfc-src-key').value = saved.sourceKeyField || '';
    $('xfc-src-file').value = saved.sourceFileField || '';
    $('xfc-types').value = saved.fileTypes || 'all';
    $('xfc-btn-label').value = saved.buttonLabel || '';
    $('xfc-instant').checked = saved.instant === true;
    var radio = document.querySelector('input[name="xfc-trigger"][value="' + (saved.trigger === 'auto' ? 'auto' : 'button') + '"]');
    if (radio) { radio.checked = true; }
  }
  $('xfc-btn-label').placeholder = LANG === 'th' ? 'ดึงไฟล์จากแอพต้นทาง' : 'Fetch files from source app';
  updateTriggerUI();

  Promise.all([
    api('/k/v1/preview/app/form/fields.json', { app: kintone.app.getId() }),
    api('/k/v1/preview/app/form/layout.json', { app: kintone.app.getId() })
  ]).then(function (res) {
    props = res[0].properties || {};
    fillKeySelect();
    fillDestSelect();
    fillSpaceSelect(collectSpacers(res[1].layout, []));
    if (saved && !isLookup(props[saved.keyField]) && saved.sourceApp) {
      loadedSrcApp = '';
    }
    updateKeyUI();
  }).catch(function (e) {
    showError(t('eLoad') + (e && e.message ? e.message : e));
  });
})(kintone.$PLUGIN_ID);
