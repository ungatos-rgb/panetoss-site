(() => {
  const wait = window.PANETOSS_PLAN.waitSeconds;
  if (!Number.isSafeInteger(wait) || wait < 0) throw Error("waitSeconds must be a non-negative integer");
  const english = document.documentElement.lang === "en";
  const duration = (wait >= 60 ? Math.floor(wait / 60) + (english ? " min " : "分") : "") +
      (wait % 60 || !wait ? wait % 60 + (english ? " sec" : "秒") : "");
  document.querySelectorAll("[data-wait]").forEach(el => el.textContent = duration);
  const box = document.querySelector(".demo");
  const clock = box.querySelector("#clock");
  const output = clock.querySelector("output");
  let state = "end", deadline, timer;
  function display(name, focus = true) {
    state = name;
    const panel = box.querySelector('[data-state="' + name + '"]');
    box.querySelectorAll("[data-state]").forEach(el => el.hidden = el !== panel);
    clock.hidden = !["end","ad","paid","home"].includes(name);
    if (clock.hidden) clearInterval(timer);
    if (focus && box.open) {
      const title = panel.querySelector("h3");
      title.tabIndex = -1;
      title.focus({preventScroll:true});
    }
  }
  function update() {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    output.value = [Math.floor(left / 60), left % 60].map(v => String(v).padStart(2,"0")).join(":");
    if (!left) {
      clearInterval(timer);
      if (state === "end") display("free");
      else if (state === "home") display("ready");
    }
  }
  function start(minutes, focus) {
    clearInterval(timer);
    deadline = Date.now() + wait * 1000;
    box.querySelector('[data-state="end"] h3').textContent =
      english ? "Your " + minutes + "-minute session has ended" :
      minutes === 60 ? "広告特典の60分が終わりました" : "無料の30分が終わりました";
    display("end",focus);
    timer = setInterval(update,250);
    update();
  }
  box.addEventListener("toggle", () => {
    if (box.open && deadline === undefined) start(30,false);
    else if (box.open && !clock.hidden) update();
  });
  box.addEventListener("click", event => {
    const button = event.target.closest("button[data-go]");
    if (!button || button.closest("[hidden]")) return;
    const action = button.dataset.go;
    if (action === "reset" || action === "next") return start(action === "next" && state === "earned" ? 60 : 30,true);
    if (action === "skip") deadline = Date.now();
    if (action === "return" || action === "resume") display("end");
    else if (action !== "skip") display(action);
    if (!clock.hidden) update();
  });
})();
