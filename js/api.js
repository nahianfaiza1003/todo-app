
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTodos() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch tasks");
    }

    return response.json();
}
