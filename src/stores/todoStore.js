import { writable, derived } from 'svelte/store';

const STORAGE_KEY = 'svelte-todo-app';

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function createTodoStore() {
  const { subscribe, set, update } = writable(loadTodos());

  subscribe((todos) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // localStorage might be full or unavailable
    }
  });

  return {
    subscribe,

    add(text) {
      if (!text.trim()) return;
      update((todos) => [
        ...todos,
        {
          id: crypto.randomUUID(),
          text: text.trim(),
          completed: false,
          createdAt: Date.now(),
        },
      ]);
    },

    toggle(id) {
      update((todos) =>
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },

    remove(id) {
      update((todos) => todos.filter((todo) => todo.id !== id));
    },

    edit(id, text) {
      if (!text.trim()) return;
      update((todos) =>
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: text.trim() } : todo
        )
      );
    },

    clearCompleted() {
      update((todos) => todos.filter((todo) => !todo.completed));
    },
  };
}

export const todos = createTodoStore();

export const filter = writable('all');

export const filteredTodos = derived([todos, filter], ([$todos, $filter]) => {
  switch ($filter) {
    case 'active':
      return $todos.filter((t) => !t.completed);
    case 'completed':
      return $todos.filter((t) => t.completed);
    default:
      return $todos;
  }
});

export const stats = derived(todos, ($todos) => ({
  total: $todos.length,
  active: $todos.filter((t) => !t.completed).length,
  completed: $todos.filter((t) => t.completed).length,
}));
