const BASE_URL = 'https://6924dc1682b59600d7219a05.mockapi.io/api/ddm';
const TODOS_URL = `${BASE_URL}/todos`;

export async function listTodos() {
  const res = await fetch(TODOS_URL);
  return res.json();
}

export async function createTodo(payload: { title: string; done?: boolean }) {
  const res = await fetch(TODOS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload), 
  });

  return res.json();
}

export async function editTodo(id: string, payload: { title?: string; done?: boolean }) {
  const res = await fetch(`${TODOS_URL}/${id}`,  {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload), 
  });

  return res.json();
}

export async function deleteTodo(id: string) {
  const res = await fetch(`${TODOS_URL}/${id}`, {
    method: 'DELETE',
  });

  return res.json();
}