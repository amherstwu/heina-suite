/**
 * Secrets live in Apps Script → Project Settings → Script properties.
 * Do not put passwords or PINs in source. This file only names the keys.
 *
 * Shared:
 *   SUITE_BRAND              heina | mcurator (default heina)
 *
 * Per brand (prefix HEINA_ or MCURATOR_):
 *   *_ADMIN_PASSWORD         organizer login (required before admin API calls)
 *   *_LOOKUP_PIN             default 4-digit order lookup PIN when a customer has none stored
 *   *_BANK_PASSWORD          shared bank-account lookup password
 *   *_PAGES_URL              optional public site URL
 *   *_ADMIN_SESSIONS         managed automatically (token → expiry). Do not edit by hand.
 */
var HEINA_DEFAULT_PAGES_URL = 'https://heinashop.github.io/';
var MCURATOR_DEFAULT_PAGES_URL = '';

function heinaScriptProp_(key) {
  try {
    var v = PropertiesService.getScriptProperties().getProperty(key);
    return v == null ? '' : String(v);
  } catch (e) {
    return '';
  }
}

function heinaSetScriptProp_(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, String(value));
}

function suiteBrandId_() {
  var raw = String(heinaScriptProp_('SUITE_BRAND') || '')
    .trim()
    .toLowerCase();
  if (raw === 'mcurator' || raw === 'mc') return 'mcurator';
  return 'heina';
}

function suiteSecretsPrefix_() {
  return suiteBrandId_() === 'mcurator' ? 'MCURATOR_' : 'HEINA_';
}

function suiteMenuName_() {
  return suiteBrandId_() === 'mcurator' ? 'MCurator Suite' : 'Heina Suite';
}

function suitePropKey_(suffix) {
  return suiteSecretsPrefix_() + suffix;
}

function suiteDefaultPagesUrl_() {
  return suiteBrandId_() === 'mcurator' ? MCURATOR_DEFAULT_PAGES_URL : HEINA_DEFAULT_PAGES_URL;
}

function heinaAdminPassword_() {
  return heinaScriptProp_(suitePropKey_('ADMIN_PASSWORD'));
}

function heinaLookupPin_() {
  var pin = heinaScriptProp_(suitePropKey_('LOOKUP_PIN')).replace(/\D/g, '').slice(0, 4);
  return /^\d{4}$/.test(pin) ? pin : '';
}

function heinaBankPassword_() {
  return String(heinaScriptProp_(suitePropKey_('BANK_PASSWORD')) || '').trim();
}

function heinaPagesUrl_() {
  var fromProp = String(heinaScriptProp_(suitePropKey_('PAGES_URL')) || '').trim();
  return fromProp || suiteDefaultPagesUrl_();
}

function heinaSafeEqual_(a, b) {
  a = String(a == null ? '' : a);
  b = String(b == null ? '' : b);
  var diff = a.length ^ b.length;
  var n = Math.max(a.length, b.length);
  for (var i = 0; i < n; i++) {
    var ca = i < a.length ? a.charCodeAt(i) : 0;
    var cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function heinaAdminSessions_() {
  try {
    var raw = heinaScriptProp_(suitePropKey_('ADMIN_SESSIONS'));
    if (!raw) return {};
    var parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

function heinaSaveAdminSessions_(map) {
  heinaSetScriptProp_(suitePropKey_('ADMIN_SESSIONS'), JSON.stringify(map || {}));
}

function heinaAdminTokenValid_(token) {
  var key = String(token || '');
  if (!key) return false;
  var map = heinaAdminSessions_();
  var exp = Number(map[key] || 0);
  return exp > Date.now();
}

function heinaIssueAdminToken_(hours) {
  var token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  var h = Math.max(1, Math.min(168, Number(hours) || 12));
  var exp = Date.now() + h * 3600000;
  var map = heinaAdminSessions_();
  var now = Date.now();
  var pruned = {};
  var n = 0;
  for (var k in map) {
    if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
    if (Number(map[k]) > now && n < 24) {
      pruned[k] = map[k];
      n++;
    }
  }
  pruned[token] = exp;
  heinaSaveAdminSessions_(pruned);
  return { token: token, expiresAt: exp, sessionHours: h };
}

function heinaClearAdminSessions_() {
  heinaSaveAdminSessions_({});
}

function heinaAdminFailCount_() {
  var cacheKey = suiteBrandId_() === 'mcurator' ? 'mcurator_admin_fail' : 'heina_admin_fail';
  var n = Number(CacheService.getScriptCache().get(cacheKey) || '0');
  return Number.isFinite(n) ? n : 0;
}

function heinaAdminLocked_() {
  return heinaAdminFailCount_() >= 5;
}

function heinaNoteAdminFail_() {
  var cacheKey = suiteBrandId_() === 'mcurator' ? 'mcurator_admin_fail' : 'heina_admin_fail';
  var n = heinaAdminFailCount_() + 1;
  CacheService.getScriptCache().put(cacheKey, String(n), 900);
  return n;
}

function heinaClearAdminFail_() {
  var cacheKey = suiteBrandId_() === 'mcurator' ? 'mcurator_admin_fail' : 'heina_admin_fail';
  CacheService.getScriptCache().remove(cacheKey);
}

function heinaAdminLogin_(pl) {
  if (heinaAdminLocked_()) {
    return { ok: false, message: '嘗試次數過多，請約 15 分鐘後再試' };
  }
  var expected = heinaAdminPassword_();
  var propName = suitePropKey_('ADMIN_PASSWORD');
  if (!String(expected).trim()) {
    return {
      ok: false,
      needsSetup: true,
      message:
        '尚未設定管理密碼。請到 Apps Script → 專案設定 → 指令碼屬性，新增 ' +
        propName +
        ' 後重新部署 Web App。'
    };
  }
  var given = pl && pl.password != null ? String(pl.password) : '';
  if (!given || !heinaSafeEqual_(given, expected)) {
    var n = heinaNoteAdminFail_();
    var left = Math.max(0, 5 - n);
    return {
      ok: false,
      message: left ? '密碼錯誤（尚可嘗試 ' + left + ' 次）' : '密碼錯誤次數過多，已鎖定約 15 分鐘'
    };
  }
  heinaClearAdminFail_();
  var issued = heinaIssueAdminToken_(12);
  return {
    ok: true,
    token: issued.token,
    expiresAt: issued.expiresAt,
    sessionHours: issued.sessionHours
  };
}

function heinaAdminChangePassword_(pl) {
  var current = pl && pl.currentPassword != null ? String(pl.currentPassword) : '';
  var next = pl && pl.newPassword != null ? String(pl.newPassword) : '';
  var expected = heinaAdminPassword_();
  if (!String(expected).trim()) {
    return { ok: false, needsSetup: true, message: '尚未設定管理密碼' };
  }
  if (!heinaSafeEqual_(current, expected)) {
    return { ok: false, message: '目前密碼不正確' };
  }
  if (String(next).length < 6) return { ok: false, message: '新密碼至少 6 字元' };
  if (heinaSafeEqual_(next, expected)) return { ok: false, message: '新密碼不可與目前密碼相同' };
  heinaSetScriptProp_(suitePropKey_('ADMIN_PASSWORD'), next);
  heinaClearAdminSessions_();
  heinaClearAdminFail_();
  return { ok: true, message: '已更新管理密碼，請重新登入' };
}
