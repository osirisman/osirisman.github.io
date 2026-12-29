/* =========================================================
   사이트 공통 설정 — 회사 정보가 정해지면 이 파일만 고치면 됩니다.
   (미정 항목은 [대괄호]로 표기)
   ========================================================= */
window.SITE = {
  name: "Rostra Studio",
  nameEn: "Rostra Studio",
  ceo: "[대표자명]",
  phone: "000-0000-0000",
  email: "contact@example.com",
  address: "[주소 미정]",
  bizNo: "000-00-00000",
  since: 2015,
  // Web3Forms 접수 키: 브라우저에서 쓰도록 만든 공개용 값이라 홈페이지에 넣어도 됩니다.
  web3formsKey: "df879688-c9ce-4010-b338-86166ebaf2f1"
};

/* 가격표 데이터 — 금액·항목 변경은 여기서만.
   price: null 이면 "금액 확정 예정"으로 표시됩니다. */
window.PRICING = {
  updated: "YYYY-MM-DD",
  note: "VAT 포함 여부 확정 예정 · 최종 금액은 상담 후 견적으로 안내",
  items: [
    { key: "shoot", title: "강의 촬영", unit: "1시간", price: null,
      desc: "촬영 시간 기준으로 산정합니다.",
      points: ["출장 촬영 (장소는 고객 준비)", "포함 항목 확정 예정", "추가 시간 단가 확정 예정"] },
    { key: "edit", title: "강의 편집", unit: "1편", price: null,
      desc: "산정 기준(편수 / 완성 분량) 확정 예정",
      points: ["컷 편집 및 검수", "수정 횟수 기준 확정 예정", "납품 형식 협의"] },
    { key: "ppt", title: "PPT 교안 디자인", unit: "1장", price: null,
      desc: "기존 교안을 강의 화면에 맞게 리디자인합니다.",
      points: ["선택 옵션 (유료)", "최소 주문 수량 확정 예정", "디자인 전후 비교 제공"] }
  ]
};

/* 공통: data-site="phone" 같은 요소에 설정값 채우기 */
function fillSite(root) {
  (root || document).querySelectorAll("[data-site]").forEach(function (el) {
    var v = window.SITE[el.dataset.site];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-years]").forEach(function (el) {
    el.textContent = (new Date().getFullYear() - window.SITE.since);
  });
}
function formatPrice(p) {
  return p == null ? "₩ ○○○,○○○" : "₩ " + p.toLocaleString("ko-KR");
}
