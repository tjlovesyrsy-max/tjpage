(function (global) {
  "use strict";

  var STORAGE_KEY = "savemore_shared_reviews_v1";

  var DEFAULT_REVIEWS = [
    {
      id: "rev-001",
      category: "SK브로드밴드",
      rating: 5,
      name: "김서연",
      info: "경기 김포시 · 2인 가구",
      combo: "SK브로드밴드 500M 단독 · 기본 공유기",
      quote: "약정 만료 시점에 요금표를 한눈에 비교해보고 진행했습니다. 숨은 조건 없이 월 요금과 단독 사은품 기준을 정확히 안내받아 깔끔하게 마무리했어요.",
      date: "2026-12-18",
      featured: true
    },
    {
      id: "rev-002",
      category: "KT",
      rating: 5,
      name: "박준호",
      info: "서울 마포구 · 재택근무 1인 가구",
      combo: "KT 1G 단독 · GIGA WIFI 무료",
      quote: "화상회의와 대용량 파일 전송이 잦아 1G로 알아봤는데, 공유기 임대료가 무료인 조건을 먼저 알려주셔서 월 고정비를 아낄 수 있었습니다.",
      date: "2026-12-14",
      featured: true
    },
    {
      id: "rev-003",
      category: "LG U+",
      rating: 5,
      name: "이지은",
      info: "인천 연수구 · 3인 가족",
      combo: "LG U+ 500M 단독 · 와이파이6 기본 제공",
      quote: "인터넷 단독인데도 사은품 조건이 좋았고 기본 공유기 추가 비용이 없어 부담이 적었습니다. 평일 오전 설치로 빠르게 끝났습니다.",
      date: "2026-12-10",
      featured: true
    },
    {
      id: "rev-004",
      category: "알뜰 인터넷",
      rating: 5,
      name: "최민석",
      info: "경기 수원시 · 1인 자취",
      combo: "KT 스카이라이프 200M · 요금할인형",
      quote: "사은품 대신 매달 나가는 요금을 낮추고 싶어서 요금할인형을 선택했어요. 200M 속도가 웹 서핑과 영상 시청에 충분하고 월 1만 원대라 만족스럽습니다.",
      date: "2026-12-06",
      featured: true
    },
    {
      id: "rev-005",
      category: "알뜰 인터넷",
      rating: 4,
      name: "정다혜",
      info: "경기 부천시 · 2인 가구",
      combo: "LG헬로비전 500M 단독 · 공유기 무료",
      quote: "설치 가능 지역 확인부터 빠르게 도와주셨고, 기본 공유기가 무료로 포함돼 가성비가 좋았습니다. 주말 설치비 할증 여부도 미리 안내해주셨어요.",
      date: "2026-12-02",
      featured: true
    },
    {
      id: "rev-006",
      category: "SK브로드밴드",
      rating: 5,
      name: "한동욱",
      info: "대구 수성구 · 1인 가구",
      combo: "SK브로드밴드 100M 단독 · 개인 공유기",
      quote: "혼자 살아서 100M로 충분할지 고민했는데 사용 패턴에 맞춰 과한 속도를 권하지 않아서 신뢰가 갔습니다. 개인 공유기 사용으로 임대료도 0원이었어요.",
      date: "2026-11-27",
      featured: true
    },
    {
      id: "rev-007",
      category: "KT",
      rating: 4,
      name: "오수진",
      info: "경기 성남시 · 4인 가족",
      combo: "KT 500M 단독 · 기본 공유기",
      quote: "가족이 동시에 접속해도 끊김 없이 안정적입니다. 계산기에서 예상 월 요금과 설치비를 미리 확인하고 상담하니 시간이 훨씬 짧았어요.",
      date: "2026-11-21",
      featured: false
    },
    {
      id: "rev-008",
      category: "LG U+",
      rating: 5,
      name: "윤태형",
      info: "광주 서구 · 소형 사무실",
      combo: "LG U+ 1G 단독 · 와이파이6 기본 제공",
      quote: "소규모 사무실 인터넷 이전하면서 통신 5사를 비교했습니다. 1G 단독 요금과 약정 조건을 정리해 보내주셔서 결정이 빨랐습니다.",
      date: "2026-11-15",
      featured: false
    }
  ];

  function cloneList(list) {
    try {
      return JSON.parse(JSON.stringify(list));
    } catch (e) {
      return list.map(function (item) {
        return Object.assign({}, item);
      });
    }
  }

  function sanitizeReview(item, idx) {
    var safe = item && typeof item === "object" ? item : {};
    var ratingNum = Number(safe.rating);
    if (!isFinite(ratingNum) || ratingNum < 1) ratingNum = 5;
    if (ratingNum > 5) ratingNum = 5;
    ratingNum = Math.round(ratingNum);

    var validCategories = ["SK브로드밴드", "KT", "LG U+", "알뜰 인터넷"];
    var category = String(safe.category || "SK브로드밴드");
    if (validCategories.indexOf(category) === -1) {
      category = "SK브로드밴드";
    }

    return {
      id: String(safe.id || ("rev-" + Date.now() + "-" + (idx || 0))),
      category: category,
      rating: ratingNum,
      name: String(safe.name || "익명 고객"),
      info: String(safe.info || "예시 고객"),
      combo: String(safe.combo || "초고속 인터넷 단독"),
      quote: String(safe.quote || ""),
      date: String(safe.date || new Date().toISOString().slice(0, 10)),
      featured: Boolean(safe.featured)
    };
  }

  function load() {
    try {
      if (!global.SAVEMORE_ADMIN || !global.localStorage) return cloneList(DEFAULT_REVIEWS);
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneList(DEFAULT_REVIEWS);
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return cloneList(DEFAULT_REVIEWS);
      }
      return parsed.map(sanitizeReview);
    } catch (e) {
      return cloneList(DEFAULT_REVIEWS);
    }
  }

  function save(list) {
    try {
      if (!global.localStorage) return false;
      var normalized = Array.isArray(list) ? list.map(sanitizeReview) : [];
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return true;
    } catch (e) {
      return false;
    }
  }

  function reset() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      // ignore storage errors
    }
    return cloneList(DEFAULT_REVIEWS);
  }

  function getFeatured(limit) {
    var list = load();
    var featured = list.filter(function (r) {
      return Boolean(r.featured);
    });
    if (typeof limit === "number" && limit > 0) {
      return featured.slice(0, limit);
    }
    return featured;
  }

  function formatStars(rating) {
    var n = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
    return "★".repeat(n) + "☆".repeat(5 - n);
  }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function exportJSON(list) {
    var target = Array.isArray(list) ? list.map(sanitizeReview) : load();
    return JSON.stringify(target, null, 2);
  }

  function exportJS(list) {
    var target = Array.isArray(list) ? list.map(sanitizeReview) : load();
    var jsonBlock = JSON.stringify(target, null, 2)
      .split("\n")
      .map(function (line, i) {
        return i === 0 ? line : "  " + line;
      })
      .join("\n");

    return [
      "(function (global) {",
      '  "use strict";',
      "",
      '  var STORAGE_KEY = "' + STORAGE_KEY + '";',
      "",
      "  var DEFAULT_REVIEWS = " + jsonBlock + ";",
      "",
      "  " + cloneList.toString(),
      "",
      "  " + sanitizeReview.toString(),
      "",
      "  " + load.toString(),
      "",
      "  " + save.toString(),
      "",
      "  " + reset.toString(),
      "",
      "  " + getFeatured.toString(),
      "",
      "  " + formatStars.toString(),
      "",
      "  " + escapeHTML.toString(),
      "",
      "  " + exportJSON.toString(),
      "",
      "  " + exportJS.toString(),
      "",
      "  global.SaveMoreReviews = {",
      "    STORAGE_KEY: STORAGE_KEY,",
      "    DEFAULT_REVIEWS: DEFAULT_REVIEWS,",
      "    load: load,",
      "    save: save,",
      "    reset: reset,",
      "    getFeatured: getFeatured,",
      "    formatStars: formatStars,",
      "    escapeHTML: escapeHTML,",
      "    exportJSON: exportJSON,",
      "    exportJS: exportJS",
      "  };",
      "})(window);"
    ].join("\n");
  }

  global.SaveMoreReviews = {
    STORAGE_KEY: STORAGE_KEY,
    DEFAULT_REVIEWS: DEFAULT_REVIEWS,
    load: load,
    save: save,
    reset: reset,
    getFeatured: getFeatured,
    formatStars: formatStars,
    escapeHTML: escapeHTML,
    exportJSON: exportJSON,
    exportJS: exportJS
  };
})(window);