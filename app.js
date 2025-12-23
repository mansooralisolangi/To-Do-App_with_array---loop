

    let array_todo = [];
    let editIndex = -1;

    function todofunction(event) {
        event.preventDefault();
        let value1 = document.querySelector(".todo_value").value.trim();
        if (value1 === "") return;

        if (editIndex >= 0) {
            array_todo[editIndex] = value1;
            editIndex = -1;
            document.querySelector(".btn-add").innerText = "Add";

            Swal.fire({
                icon: 'success',
                title: 'Updated!',
                text: 'Your task has been updated.',
                timer: 1500,
                showConfirmButton: false
            });
        } else {
            array_todo.unshift(value1);

            Swal.fire({
                icon: 'success',
                title: 'Added!',
                text: 'Your task has been added.',
                timer: 1500,
                showConfirmButton: false
            });
        }

        document.querySelector(".todo_value").value = "";

        let result = document.getElementById("todo-list");
        result.innerHTML = "";
        for (let i = 0; i < array_todo.length; i++) {
            result.innerHTML += `
            <div class="todo-item">
                <span>${array_todo[i]}</span>
                <div class="actions">
                    <button onclick="editTodo(${i})">Edit</button>
                    <button onclick="deleteTodo(${i})">Delete</button>
                </div>
            </div>
        `;
        }
    }

    function editTodo(i) {
        document.querySelector(".todo_value").value = array_todo[i];
        document.querySelector(".btn-add").innerText = "Update";
        editIndex = i;
    }

    function deleteTodo(i) {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                array_todo.splice(i, 1);

                Swal.fire({
                    icon: 'success',
                    title: 'Deleted!',
                    text: 'Your task has been deleted.',
                    timer: 1500,
                    showConfirmButton: false
                });

                let resultDiv = document.getElementById("todo-list");
                resultDiv.innerHTML = "";
                for (let j = 0; j < array_todo.length; j++) {
                    resultDiv.innerHTML += `
                    <div class="todo-item">
                        <span>${array_todo[j]}</span>
                        <div class="actions">
                            <button onclick="editTodo(${j})">Edit</button>
                            <button onclick="deleteTodo(${j})">Delete</button>
                        </div>
                    </div>
                `;
                }
            }
        });
    }
