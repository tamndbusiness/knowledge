(function () {
  var STORAGE_KEY = "knowledge_lessons_v1";

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Ignore storage restrictions under strict file:// policies */
    }
  }

  var state = loadState();

  /* Lesson / item page: mark complete checkbox */
  var lessonCheckboxes = Array.prototype.slice.call(
    document.querySelectorAll('input[type="checkbox"][data-lesson-id]')
  );

  lessonCheckboxes.forEach(function (cb) {
    var id = cb.getAttribute("data-lesson-id");
    cb.checked = Boolean(state[id]);
    cb.addEventListener("change", function () {
      if (cb.checked) {
        state[id] = true;
      } else {
        delete state[id];
      }
      saveState(state);
    });
  });

  /* Lesson / item page: Expand / Collapse all Active Recall Q&A blocks */
  var expandBtns = Array.prototype.slice.call(
    document.querySelectorAll("[data-expand-all]")
  );
  var collapseBtns = Array.prototype.slice.call(
    document.querySelectorAll("[data-collapse-all]")
  );

  expandBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("details.qa").forEach(function (d) {
        d.open = true;
      });
    });
  });

  collapseBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("details.qa").forEach(function (d) {
        d.open = false;
      });
    });
  });

  /* Hub page: sync individual lesson statuses or grouped item roll-ups */
  var hubGroupRows = Array.prototype.slice.call(
    document.querySelectorAll("[data-hub-group-ids]")
  );
  var hubItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-hub-lesson-id]")
  );
  var hubFill = document.getElementById("hubProgressFill");
  var hubText = document.getElementById("hubProgressText");
  var progressUnit =
    (hubText && hubText.getAttribute("data-progress-unit")) || "chapters";

  if (hubGroupRows.length > 0) {
    var groupDoneTotal = 0;
    var groupAllTotal = 0;

    hubGroupRows.forEach(function (row) {
      var rawIds = row.getAttribute("data-hub-group-ids") || "";
      var ids = rawIds
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
      var groupDone = 0;
      ids.forEach(function (id) {
        if (state[id]) {
          groupDone += 1;
        }
      });

      var isGroupDone = ids.length > 0 && groupDone === ids.length;
      row.classList.toggle("is-done", isGroupDone);
      var pill = row.querySelector("[data-status-pill]");
      if (pill) {
        pill.textContent = groupDone + " / " + ids.length;
      }

      groupDoneTotal += groupDone;
      groupAllTotal += ids.length;
    });

    if (hubFill && hubText) {
      var gPct =
        groupAllTotal > 0
          ? Math.round((groupDoneTotal / groupAllTotal) * 100)
          : 0;
      hubFill.style.width = gPct + "%";
      hubText.textContent =
        groupDoneTotal +
        " / " +
        groupAllTotal +
        " " +
        progressUnit +
        " completed (" +
        gPct +
        "%)";
    }
  } else if (hubItems.length > 0) {
    var doneCount = 0;
    hubItems.forEach(function (row) {
      var id = row.getAttribute("data-hub-lesson-id");
      var pill = row.querySelector("[data-status-pill]");
      var isDone = Boolean(state[id]);
      row.classList.toggle("is-done", isDone);
      if (pill) {
        pill.textContent = isDone ? "Completed" : "Unread";
      }
      if (isDone) {
        doneCount += 1;
      }
    });

    if (hubFill && hubText) {
      var pct = Math.round((doneCount / hubItems.length) * 100);
      hubFill.style.width = pct + "%";
      hubText.textContent =
        doneCount +
        " / " +
        hubItems.length +
        " " +
        progressUnit +
        " completed (" +
        pct +
        "%)";
    }
  }
})();
