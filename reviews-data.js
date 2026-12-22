(function (global) {
  "use strict";

  var STORAGE_KEY = "savemore_shared_reviews_v1";

  var DEFAULT_REVIEWS = [
    {
      id: "rev-001",
      category: "올인원 결합",
      rating: 5,
      name: "김서연",
      info: "경기 김포시 · 4인 가족",
      combo: "인터넷 500M + IPTV 베이직 + 직수 정수기",
      quote: "인터넷이랑 IPTV 약정이 끝나서 정수기까지 한 번에 정리했어요. 따로 알아볼 때보다 월 고정비가 확 줄고, 설치 일정도 하루에 맞춰줘서 너무 편했습니다.",
      date: "2026-12-18",
      featured: true
    },
    {
      id: "rev-002",
      category: "인터넷+IPTV",
      rating: 5,
      name: "박준호",
      info: "서울 마포구 · 2인 신혼부부",
      combo: "SK브로드밴드 500M + B tv 이코노미",
      quote: "아정당 기준 요금표랑 꼼꼼히 비교해보고 상담받았는데 숨은 조건 없이 깔끔하게 설명해주셨어요. 평일 오전 설치로 빠르게 끝났고 사은품 안내도 투명했습니다.",
      date: "2026-12-14",
      featured: true
    },
    {
      id: "rev-003",
      category: "정수기",
      rating: 5,
      name: "이지은",
      info: "인천 연수구 · 3인 가족",
      combo: "직수 얼음 정수기 (방문 관리형)",
      quote: "물 끓여 먹는 게 번거로워서 얼음 정수기로 바꿨는데 자가관리보다 방문관리 조건이 생각보다 합리적이었어요. 사은품이랑 첫 달 혜택까지 잘 챙겨주셨습니다.",
      date: "2026-12-10",
      featured: true
    },
    {
      id: "rev-004",
      category: "올인원 결합",
      rating: 5,
      name: "최민석",
      info: "경기 수원시 · 재택근무 1인 가구",
      combo: "KT 1G + TV 베이직 + 냉온 직수 정수기",
      quote: "화상회의와 대용량 파일 전송 때문에 1G 인터넷이 꼭 필요했는데, IPTV와 정수기를 같이 묶으니 체감 비용이 훨씬 가벼워졌어요. 공유기 옵션도 친절히 골라주셨습니다.",
      date: "2026-12-06",
      featured: true
    },
    {
      id: "rev-005",
      category: "인터넷+IPTV",
      rating: 4,
      name: "정다혜",
      info: "부산 해운대구 · 3인 가족",
      combo: "LG U+ 500M + U+tv 실속형",
      quote: "아이들이랑 보기 좋은 채널 구성을 찾다가 LG U+ 실속형으로 결정했어요. 셋톱박스 임대료 포함 금액을 미리 계산기에서 확인하고 가서 상담 시간이 짧았습니다.",
      date: "2026-12-02",
      featured: true
    },
    {
      id: "rev-006",
      category: "인터넷+IPTV",
      rating: 5,
      name: "한동욱",
      info: "대구 수성구 · 2인 가구",
      combo: "KT 스카이라이프 100M + ipit TV 베이직",
      quote: "부모님 댁 TV랑 인터넷만 가볍게 쓰실 거라 알뜰 요금제로 알아봤어요. 월 3만 원 초반대로 채널도 넉넉하고 KT 망이라 끊김도 없어서 아주 만족하십니다.",
      date: "2026-11-27",
      featured: false
    },
    {
      id: "rev-007",
      category: "정수기",
      rating: 4,
      name: "오수진",
      info: "경기 성남시 · 1인 가구",
      combo: "슬림 냉온 직수 정수기 (자가 관리형)",
      quote: "주방이 좁아 슬림형 모델 위주로 추천받았는데 공간 차지가 적어서 좋아요. 필터 교체 주기와 약정 만료 조건까지 문서로 정리해 보내주셔서 안심됐습니다.",
      date: "2026-11-21",
      featured: false
    },
    {
      id: "rev-008",
      category: "올인원 결합",
      rating: 5,
      name: "윤태형",
      info: "광주 서구 · 4인 가족",
      combo: "LG U+ 500M + 프리미엄 TV + 얼음 정수기",
      quote: "가족이 모두 TV를 자주 보고 물도 많이 마셔서 올인원으로 바꿨습니다. 3년 총 비용 기준으로 계산해보니 사은품 혜택 덕분에 훨씬 이득이었어요.",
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

    var validCategories = ["올인원 결합", "인터넷+IPTV", "정수기"];
    var category = String(safe.category || "인터넷+IPTV");
    if (validCategories.indexOf(category) === -1) {
      category = "인터넷+IPTV";
    }

    return {
      id: String(safe.id || ("rev-" + Date.now() + "-" + (idx || 0))),
      category: category,
      rating: ratingNum,
      name: String(safe.name || "익명 고객"),
      info: String(safe.info || "인증 고객"),
      combo: String(safe.combo || "인터넷 · IPTV · 정수기"),
      quote: String(safe.quote || ""),
      date: String(safe.date || new Date().toISOString().slice(0, 10)),
      featured: Boolean(safe.featured)
    };
  }

  function load() {
    try {
      if (!global.localStorage) return cloneList(DEFAULT_REVIEWS);
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneList(DEFAULT_REVIEWS);
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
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
    if (featured.length === 0) {
      featured = list.slice(0, limit || 3);
    }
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