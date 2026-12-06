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

  /* Lesson page: mark chapter complete checkbox */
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

  /* Lesson page: Expand / Collapse all Active Recall Q&A blocks */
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

  /* Hub page: sync chapter statuses & hub progress bar */
  var hubItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-hub-lesson-id]")
  );
  var hubFill = document.getElementById("hubProgressFill");
  var hubText = document.getElementById("hubProgressText");

  if (hubItems.length > 0) {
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
        doneCount + " / " + hubItems.length + " chapters completed (" + pct + "%)";
    }
  }
})();
