const STORAGE_KEY = 'svelte-todo-app';

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

let todoList = $state(loadTodos());
let currentFilter = $state('all');

$effect.root(() => {
  $effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
    } catch {
      // localStorage might be full or unavailable
    }
  });
});

export const todos = {
  get list() {
    return todoList;
  },

  add(text) {
    if (!text.trim()) return;
    todoList = [
      ...todoList,
      {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
        createdAt: Date.now(),
      },
    ];
  },

  toggle(id) {
    todoList = todoList.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
  },

  remove(id) {
    todoList = todoList.filter((todo) => todo.id !== id);
  },

  edit(id, text) {
    if (!text.trim()) return;
    todoList = todoList.map((todo) =>
      todo.id === id ? { ...todo, text: text.trim() } : todo
    );
  },

  clearCompleted() {
    todoList = todoList.filter((todo) => !todo.completed);
  },
};

export const filter = {
  get current() {
    return currentFilter;
  },
  set(value) {
    currentFilter = value;
  },
};

const _filteredTodos = $derived.by(() => {
  switch (currentFilter) {
    case 'active':
      return todoList.filter((t) => !t.completed);
    case 'completed':
      return todoList.filter((t) => t.completed);
    default:
      return todoList;
  }
});

export function getFilteredTodos() {
  return _filteredTodos;
}

const _stats = $derived({
  total: todoList.length,
  active: todoList.filter((t) => !t.completed).length,
  completed: todoList.filter((t) => t.completed).length,
});

export function getStats() {
  return _stats;
}
