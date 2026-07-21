const Router = (() => {
  let current = "home";
  let params = {};
  const el = () => document.getElementById("app");

  const screens = {
    home: () => ScreenHome.render(el()),
    drug: () => ScreenDrugSearch.render(el(), params),
    pathology: () => ScreenPathology.render(el(), params),
    age: () => ScreenAge.render(el(), params),
    acupuncture: () => ScreenAcupuncture.render(el(), params),
    detail: () => ScreenDetail.render(el(), params)
  };

  function go(route, p = {}) {
    current = route;
    params = p;
    render();
    updateTabbar();
    window.scrollTo(0, 0);
  }

  function render() {
    el().innerHTML = "";
    screens[current]();
  }

  function updateTabbar() {
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === current || (current === "detail" && btn.dataset.route === params.fromTab));
    });
  }

  return { go, updateTabbar };
})();
