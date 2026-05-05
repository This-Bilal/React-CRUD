const KEY = "todos";

export const createTodo = (todos) => {
    localStorage.setItem(KEY, JSON.stringify(todos))
};

export const getTodo = () => {
    const data = localStorage.getItem(KEY)
    const result = data ? JSON.parse(data) : []
    return result;
};