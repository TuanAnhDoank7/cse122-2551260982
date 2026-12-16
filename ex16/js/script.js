(function () {
    const formEl = document.getElementById("todo-form");
    const inputEl = document.getElementById("todo-input");
    const errorEl = document.getElementById("todo-error");
    const listEl = document.getElementById("todo-list");
    const counterEl = document.getElementById("todo-counter");

    let nextId = 4;
    let tasks = [
        { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, text: "Làm bài tập CSS Grid", done: false },
        { id: 3, text: "Quay video OBS nộp bài", done: false }
    ];

    function updateCounter() {
        const remaining = tasks.filter(function (task) {
            return !task.done;
        }).length;
        counterEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
    }

    function renderTasks() {
        listEl.textContent = "";

        if (tasks.length === 0) {
            const emptyItem = document.createElement("li");
            emptyItem.className = "todo-empty";
            emptyItem.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
            listEl.appendChild(emptyItem);
            updateCounter();
            return;
        }

        const fragment = document.createDocumentFragment();

        tasks.forEach(function (task) {
            const li = document.createElement("li");
            li.className = task.done ? "todo-item done" : "todo-item";

            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "todo-toggle";
            toggleBtn.setAttribute("aria-pressed", String(task.done));
            toggleBtn.addEventListener("click", function () {
                toggleTask(task.id);
            });

            const checkBox = document.createElement("span");
            checkBox.className = "todo-check";
            checkBox.setAttribute("aria-hidden", "true");
            checkBox.textContent = task.done ? "✓" : "";

            const textSpan = document.createElement("span");
            textSpan.className = "todo-text";
            textSpan.textContent = task.text;

            toggleBtn.appendChild(checkBox);
            toggleBtn.appendChild(textSpan);

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn-delete";
            deleteBtn.textContent = "Xoá";
            deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);
            deleteBtn.addEventListener("click", function () {
                deleteTask(task.id);
            });

            li.appendChild(toggleBtn);
            li.appendChild(deleteBtn);
            fragment.appendChild(li);
        });

        listEl.appendChild(fragment);
        updateCounter();
    }

    function showError(message) {
        errorEl.textContent = message;
        errorEl.hidden = false;
        inputEl.setAttribute("aria-invalid", "true");
    }

    function clearError() {
        errorEl.textContent = "";
        errorEl.hidden = true;
        inputEl.setAttribute("aria-invalid", "false");
    }

    function addTask(text) {
        const trimmed = text.trim();
        if (!trimmed) {
            showError("Vui lòng nhập nội dung công việc trước khi thêm!");
            inputEl.focus();
            return false;
        }
        clearError();
        tasks.push({
            id: nextId,
            text: trimmed,
            done: false
        });
        nextId += 1;
        renderTasks();
        return true;
    }

    function toggleTask(id) {
        tasks = tasks.map(function (task) {
            if (task.id === id) {
                return { id: task.id, text: task.text, done: !task.done };
            }
            return task;
        });
        renderTasks();
    }

    function deleteTask(id) {
        tasks = tasks.filter(function (task) {
            return task.id !== id;
        });
        renderTasks();
    }

    function init() {
        inputEl.setAttribute("aria-invalid", "false");

        inputEl.addEventListener("input", function () {
            if (inputEl.value.trim().length > 0) {
                clearError();
            }
        });

        formEl.addEventListener("submit", function (event) {
            event.preventDefault();
            if (addTask(inputEl.value)) {
                inputEl.value = "";
                inputEl.focus();
            }
        });

        renderTasks();
    }

    document.addEventListener("DOMContentLoaded", init);
})();
