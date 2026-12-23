// Google Apps Script. 키는 코드가 아닌 '스크립트 속성'에 저장:
// KEY, SECRET, FROM(등록한 발신번호), OWNER(알림 받을 번호), PFID, TEMPLATE(알림톡, 선택)
function doPost(e) {
  var p = e.parameter, c = CacheService.getScriptCache();
  var n = Number(c.get("n") || 0);
  if (p.hp || !p.name || !/^0\d{8,10}$/.test(p.phone) || c.get(p.phone) || n >= 20) return out(false);
  var s = function (v) { return "'" + String(v || "").slice(0, 500); };
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([new Date(), s(p.name), s(p.phone), s(p.category), s(p.time), s(p.memo)]);
  c.put(p.phone, "1", 60); c.put("n", String(n + 1), 3600);
  var P = PropertiesService.getScriptProperties().getProperties();
  var text = "[SaveMore 상담신청]\n" + [p.name, p.phone, p.category, p.time, p.memo].join("\n").slice(0, 600);
  var msgs = [{ to: P.OWNER, from: P.FROM, text: text }];
  if (P.PFID && P.TEMPLATE) msgs.push({ to: P.OWNER, from: P.FROM, kakaoOptions: { pfId: P.PFID, templateId: P.TEMPLATE, disableSms: true,
    variables: { "#{이름}": p.name, "#{연락처}": p.phone, "#{상품}": p.category } } });
  var date = new Date().toISOString(), salt = Utilities.getUuid().replace(/-/g, "");
  var sig = Utilities.computeHmacSha256Signature(date + salt, P.SECRET).map(function (b) { return ("0" + (b & 255).toString(16)).slice(-2); }).join("");
  try {
    UrlFetchApp.fetch("https://api.solapi.com/messages/v4/send-many/detail", { method: "post", contentType: "application/json",
      headers: { Authorization: "HMAC-SHA256 apiKey=" + P.KEY + ", date=" + date + ", salt=" + salt + ", signature=" + sig },
      payload: JSON.stringify({ messages: msgs }) });
  } catch (err) { console.error(err); } // 접수 내역은 시트에 남음
  return out(true);
}
function out(ok) { return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON); }
