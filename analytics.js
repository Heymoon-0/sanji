// Google Analytics 4 측정 ID(G-로 시작)를 넣으면 추적이 시작됩니다. 비워 두면 아무것도 보내지 않습니다.
const GA_ID = "";

(function () {
  if (!GA_ID) return;

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", GA_ID); // 방문(page_view)은 자동으로 기록됩니다.

  // 손님용: 상단 버튼 → 상품의 사전예약 버튼
  document.querySelectorAll('a[href="#products"]').forEach(link =>
    link.addEventListener("click", () => gtag("event", "view_products")));

  document.querySelectorAll('button[data-form="customer"]').forEach(button =>
    button.addEventListener("click", () => gtag("event", "click_reserve", {
      item_name: button.closest(".card").querySelector("h3").textContent
    })));

  // 사장님용: 입점 문의 버튼
  document.querySelectorAll('button[data-form="farm"]').forEach(button =>
    button.addEventListener("click", () => gtag("event", "click_farm_inquiry")));

  const notice = document.createElement("p");
  notice.textContent = "방문 통계를 확인하기 위해 쿠키를 사용하는 Google Analytics를 이용합니다.";
  document.querySelector("footer").appendChild(notice);
})();
