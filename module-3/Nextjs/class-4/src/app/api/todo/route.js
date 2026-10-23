import { NextResponse } from "next/server";

const todos = [
    {
        id: 1,
        title: "Learn Next.js",
        completed: false
    },
    {
        id: 2,
        title: "Build a Todo App",
        completed: true
    },
    {
        id: 3,
        title: "Deploy the App",
        completed: false
    }
]


export async function GET() {

    return NextResponse.json(todos);
}


export async function POST(request) {
    const data = await request.json();

    const newTodo = {
        id: todos.length + 1,
        title: data.title,
        completed: false
    };

    todos.push(newTodo);

    return NextResponse.json({
        message: "Todo item created successfully",
    })
}

export async function PUT(request) {
    const {id , title, completed} = await request.json();

    const findTodo = todos.find(todo => todo.id === id);

    if(!findTodo) {
        return NextResponse.json({
            message: "Todo item not found",
        }, {status: 404})
    }

    findTodo.title = title;
    findTodo.completed = completed;

    return NextResponse.json({
        message: "Todo item updated successfully",
    })

}


export async function DELETE(request) {
    const {id} = await request.json();

    const filteredTodos = todos.filter(todo => todo.id !== id);
    
    todos.length = 0;
    todos.push(...filteredTodos);

    return NextResponse.json({
        message: "Todo item deleted successfully",
    })
    
}
