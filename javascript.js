        let tasks = [];
       
        const taskInput = document.getElementById("taskInput");
        const dueDateInput = document.getElementById("dueDateInput");
        const taskList = document.getElementById("taskList");
        const addBtn = document.getElementById("addBtn");
        const clearBtn = document.getElementById("clearBtn");

        loadTasks();
       
        addBtn.addEventListener("click", addTask);

        clearBtn.addEventListener("click", clearAll);

        function addTask(){

            const taskName = taskInput.value.trim();

            const dueDate = dueDateInput.value;

            if(taskName === "" || dueDate === ""){
                alert("Please fill in all fields");
                return;
            }

            const task = {

                name: taskName,

                dueDate: dueDate,

                createdDate: new Date().toLocaleDateString(),

                completed: false
            };

            tasks.push(task);

            saveTasks();

            displayTasks();

            taskInput.value = "";

            dueDateInput.value = "";
        }

        function displayTasks(){

            taskList.innerHTML = "";

            tasks.forEach((task, index) => {

                const taskDiv = document.createElement("div");

                taskDiv.classList.add("task");

                taskDiv.innerHTML = `

                    <div class="task-top">

                        <div class="task-name ${task.completed ? "completed" : ""}">
                            ${task.name}
                        </div>

                        <div>
                            ${task.completed ? " Done" : "Not Done"}
                        </div>

                    </div>

                    <div class="task-details">
                        <p><strong>Due Date:</strong> ${task.dueDate}</p>
                        <p><strong>Created:</strong> ${task.createdDate}</p>
                    </div>

                    <div class="task-buttons">

                        <button 
                            class="check-btn"
                            onclick="toggleTask(${index})">
                            ${task.completed ? "Uncheck" : "Check"}
                        </button>

                        <button 
                            class="edit-btn"
                            onclick="updateTask(${index})">
                            Edit
                        </button>

                        <button 
                            class="delete-btn"
                            onclick="removeTask(${index})"
                            Delete
                        </button>

                    </div>
                `;

                taskList.appendChild(taskDiv);
            });
        }

        function removeTask(index){

            tasks.splice(index, 1);

            saveTasks();

            displayTasks();
        }

        function toggleTask(index){

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

            displayTasks();
        }

        function updateTask(index){

            const newTaskName = prompt(
                "Update task name:",
                tasks[index].name
            );

            const newDueDate = prompt(
                "Update due date:",
                tasks[index].dueDate
            );

            if(newTaskName !== null && newTaskName.trim() !== ""){

                tasks[index].name = newTaskName;
            }

            if(newDueDate !== null && newDueDate.trim() !== ""){

                tasks[index].dueDate = newDueDate;
            }

            saveTasks();

            displayTasks();
        }

        function clearAll(){

            const confirmClear = confirm(
                "Are you sure you want to delete all tasks?"
            );

            if(confirmClear){

                tasks = [];

                localStorage.removeItem("tasks");

                displayTasks();
            }
        }

        function saveTasks(){

            localStorage.setItem(
                "tasks",
                JSON.stringify(tasks)
            );
        }

        function loadTasks(){

            const savedTasks = localStorage.getItem("tasks");

            if(savedTasks){

                tasks = JSON.parse(savedTasks);
            }

            displayTasks();
        }
