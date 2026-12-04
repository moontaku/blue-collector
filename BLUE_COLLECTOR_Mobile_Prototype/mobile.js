(() => {
  const controls = document.querySelector("#touch-controls");
  const stick = document.querySelector("#touch-stick");
  const knob = document.querySelector("#touch-knob");
  const risk = document.querySelector("#touch-risk");
  let pointer = null;
  let originX = 0;
  let originY = 0;

  function release() {
    const capturedPointer = pointer;
    pointer = null;
    touchMovement.x = 0;
    touchMovement.y = 0;
    knob.style.transform = "";
    if (capturedPointer !== null && stick.hasPointerCapture(capturedPointer)) {
      stick.releasePointerCapture(capturedPointer);
    }
  }

  function syncControls() {
    controls.hidden = modeBoard.hidden;
    if (controls.hidden) release();
    risk.textContent = readyActive ? "GO" : gameMode === "war" ? "SAFE" : "RISK";
    risk.setAttribute("aria-pressed", String(gameMode === "war"));
  }

  stick.addEventListener("pointerdown", event => {
    if (pointer !== null || event.button !== 0 || (!running && !readyActive)) return;
    event.preventDefault();
    stick.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    originX = event.clientX;
    originY = event.clientY;
    if (readyActive) startReadyGame();
    syncControls();
  });

  stick.addEventListener("pointermove", event => {
    if (event.pointerId !== pointer) return;
    const x = event.clientX - originX;
    const y = event.clientY - originY;
    const distance = Math.hypot(x, y);
    const radius = Math.max(12, stick.clientWidth * 0.24);
    const strength = Math.max(0, Math.min(1, (distance - 5) / (radius - 5)));
    const scale = distance ? strength / distance : 0;
    touchMovement.x = x * scale;
    touchMovement.y = y * scale;
    knob.style.transform = `translate(${touchMovement.x * radius}px, ${touchMovement.y * radius}px)`;
  });

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    stick.addEventListener(type, event => {
      if (event.pointerId === pointer) release();
    });
  }
  window.addEventListener("blur", release);
  window.addEventListener("resize", release);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) release();
  });
  function activateRisk() {
    if (readyActive) startReadyGame();
    else toggleGameMode();
    syncControls();
  }

  risk.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    event.preventDefault();
    activateRisk();
  });
  risk.addEventListener("click", event => {
    if (event.detail === 0) activateRisk();
  });

  const observer = new MutationObserver(syncControls);
  observer.observe(modeBoard, { attributeFilter: ["hidden", "class"] });
  observer.observe(readyOverlay, { attributeFilter: ["hidden"] });
  observer.observe(restartButton, { attributeFilter: ["hidden"] });
  restartButton.addEventListener("click", release, true);
  syncControls();
})();

// STEP 02-1: Read-only diagnostics for comparing mobile browsers.
if (new URLSearchParams(location.search).get("mobile-qa") === "1") {
  const panel = document.createElement("details");
  panel.id = "mobile-qa";
  panel.innerHTML = `<summary>QA · 화면 측정</summary>
    <div class="qa-payload"><button type="button">측정값 갱신</button>
    <label>측정 결과 (길게 눌러 복사)<textarea readonly rows="8" spellcheck="false"></textarea></label></div>`;
  const probe = document.createElement("div");
  probe.className = "qa-insets";
  panel.append(probe);
  document.body.append(panel);

  const output = panel.querySelector("textarea");
  const measure = () => {
    const stage = document.querySelector("#game");
    const canvas = document.querySelector("#canvas");
    const controls = document.querySelector("#touch-controls");
    const stick = document.querySelector("#touch-stick");
    const start = document.querySelector("#start-screen");
    const viewport = window.visualViewport;
    const rect = canvas.getBoundingClientRect();
    const controlStyle = getComputedStyle(controls);
    const insets = getComputedStyle(probe);
    const round = n => Math.round(n * 100) / 100;
    const left = viewport?.offsetLeft ?? 0;
    const right = left + (viewport?.width ?? window.innerWidth);
    const visibleStick = stick.getBoundingClientRect();
    const queries = ["(max-width: 760px)", "(max-width: 470px)",
      "(max-height: 515px) and (min-width: 761px)", "(orientation: landscape)",
      "(pointer: coarse)", "(any-pointer: coarse)"];

    const menus = [start, document.querySelector("#color-intro"),
      ...document.querySelectorAll("#help-overlay, #shop-overlay, #achievements-overlay, #settings-overlay, #end-screen")];
    const screen = menus.find(element => element && !element.hidden && element !== start)
      || (!start.hidden ? start : null);

    output.value = JSON.stringify({
      screen: screen?.id ?? (controls.hidden ? "other" : "play/ready"),
      inner: [innerWidth, innerHeight],
      documentClient: [document.documentElement.clientWidth, document.documentElement.clientHeight],
      visualViewport: viewport ? {
        width: round(viewport.width), height: round(viewport.height),
        scale: round(viewport.scale), offset: [round(left), round(viewport.offsetTop)]
      } : null,
      devicePixelRatio,
      orientation: window.screen.orientation?.type ?? (matchMedia("(orientation: landscape)").matches ? "landscape" : "portrait"),
      media: Object.fromEntries(queries.map(query => [query, matchMedia(query).matches])),
      menuColumns: start.hidden ? null : getComputedStyle(start.querySelector(".pixel-cabinet-inner")).gridTemplateColumns,
      secondaryMenuColumns: start.hidden ? null : getComputedStyle(start.querySelector(".pixel-secondary-menu")).gridTemplateColumns,
      stageScale: getComputedStyle(stage).getPropertyValue("--stage-scale").trim(),
      canvas: { internal: [canvas.width, canvas.height], displayed: [round(rect.width), round(rect.height)] },
      canvasMarginsLeftRight: {
        viewport: [round(rect.left - left), round(right - rect.right)],
        insideSafeArea: [round(rect.left - left - parseFloat(insets.paddingLeft)), round(right - rect.right - parseFloat(insets.paddingRight))]
      },
      joystick: visibleStick.width ? {
        displayed: [round(visibleStick.width), round(visibleStick.height)], clientWidth: stick.clientWidth,
        maxInputRadius: round(Math.max(12, stick.clientWidth * 0.24)), deadzone: 5
      } : null,
      safeArea: Object.fromEntries(["top", "right", "bottom", "left"].map(edge =>
        [edge, insets.getPropertyValue("padding-" + edge)])),
      controls: { visible: !controls.hidden && controlStyle.display !== "none",
        left: controlStyle.left, right: controlStyle.right, bottom: controlStyle.bottom }
    }, null, 2);
  };

  panel.addEventListener("toggle", () => { if (panel.open) measure(); });
  panel.querySelector("button").addEventListener("click", measure);
}
