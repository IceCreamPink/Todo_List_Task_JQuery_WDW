$(document).ready(function () {
  let taskId = 0;
  $("#addBtn").click(function () {
    addTask();
  });

  $("#taskInput").keypress(function (e) {
    if (e.which === 13) {
      // Enter key
      addTask();
    }
  });

  function addTask() {
    const taskText = $("#taskInput").val().trim();
    if (taskText === "") {
      $("#taskInput").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
      return;
    }
    $(".empty-state").remove();
    taskId++;

    const taskHtml = `
                    <li class="task-item" data-id="${taskId}" style="display:none;">
                        <div class="task-content">
                            <input type="checkbox" class="task-checkbox">
                            <span class="task-text">${taskText}</span>
                        </div>
                        <button class="delete-btn">Hapus</button>
                    </li>
                `;
    $("#taskList").append(taskHtml);
    $(`[data-id="${taskId}"]`).slideDown(400);
    $("#taskInput").val("");

    updateCounter();
  }

  $("#taskList").on("change", ".task-checkbox", function () {
    const taskItem = $(this).closest(".task-item");

    if ($(this).is(":checked")) {
      taskItem.fadeOut(200, function () {
        taskItem.addClass("completed").fadeIn(200);
      });
    } else {
      taskItem.fadeOut(200, function () {
        taskItem.removeClass("completed").fadeIn(200);
      });
    }

    updateCounter();
    applyFilter();
  });

  $("#taskList").on("click", ".delete-btn", function () {
    const taskItem = $(this).closest(".task-item");
    const taskText = taskItem.find(".task-text").text();

    if (confirm(`Apakah Anda yakin ingin menghapus tugas: "${taskText}"?`)) {
      taskItem.slideUp(300, function () {
        $(this).fadeOut(200, function () {
          $(this).remove();
          updateCounter();
          checkEmptyState();
          applyFilter();

          alert("Tugas berhasil dihapus!");
        });
      });
    }
  });

  $("#taskList").on("click", ".task-content", function () {
    const checkbox = $(this).find(".task-checkbox");
    checkbox.prop("checked", !checkbox.prop("checked")).trigger("change");
  });

  $(".filter-btn").click(function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const filter = $(this).data("filter");
    applyFilter(filter);
  });

  function applyFilter(filter) {
    if (!filter) {
      filter = $(".filter-btn.active").data("filter");
    }

    const allTasks = $(".task-item");

    if (filter === "all") {
      allTasks.fadeIn(300);
    } else if (filter === "active") {
      allTasks.each(function () {
        if ($(this).hasClass("completed")) {
          $(this).fadeOut(300);
        } else {
          $(this).fadeIn(300);
        }
      });
    } else if (filter === "completed") {
      allTasks.each(function () {
        if ($(this).hasClass("completed")) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(300);
        }
      });
    }
  }

  function updateCounter() {
    const activeCount = $(".task-item").not(".completed").length;
    $("#activeCount").text(activeCount);
  }

  function checkEmptyState() {
    if ($(".task-item").length === 0) {
      $("#taskList").html(
        '<li class="empty-state">Belum ada tugas. Tambahkan tugas pertama Anda!</li>'
      );
    }
  }

  $("h1").hide().fadeIn(1000);
});
