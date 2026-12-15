import React, {useState} from "react";

function App(){
    const[inputValue,setInputValue] = useState("");
    const[todos,setTodos] = useState<Todo[]>([]);

    type Todo ={
        inputValue: string;
        id: number;
        checked: boolean;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        //console.log(e.target.value);
        setInputValue(e.target.value);
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newTodo : Todo = {
            inputValue: inputValue,
            id: todos.length,
            checked: false,
        };

        setTodos([newTodo, ...todos]);
        setInputValue("");
    }

    const handleEdit = (e:React.ChangeEvent<HTMLInputElement>, id:number, inputValue:string) =>{
        const editTodo = todos.map((todo) =>{
            if(todo.id === id){
                todo.inputValue = inputValue;
            }
            return todo;
        })

        setTodos(editTodo)
    }

    const handleChecked = (e:React.ChangeEvent<HTMLInputElement>, id:number, checked:boolean) =>{
        const editTodo = todos.map((todo) =>{
            if(todo.id === id){
                todo.checked = !checked;
            }
            return todo;
        })
        setTodos(editTodo);
    }

    const handleDelete = (id:number) => {
        const editTodo = todos.filter((todo) => todo.id !== id);
        setTodos(editTodo);
    }

    return(
        <div className="App">
            <div>
                <h2>TODOApp</h2>
                <form onSubmit={(e) => handleSubmit(e)}>
                    <input type="text" onChange={(e) => handleChange(e)} value={inputValue}/>
                    <input type="submit" value="作成" />
                </form>
                <ul>
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            <input type="text" onChange={(e) => handleEdit(e,todo.id, e.target.value)} value={todo.inputValue} disabled={todo.checked}/>
                            <input type="checkbox" onChange={(e) => handleChecked(e, todo.id, todo.checked)} />
                            <button onClick={() => handleDelete(todo.id)}>削除</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default App;