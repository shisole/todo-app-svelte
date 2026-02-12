<script>
  import { todos } from '../stores/todoStore.svelte.js';

  let { todo } = $props();
  let editing = $state(false);
  let editText = $state('');

  function startEdit() {
    editing = true;
    editText = todo.text;
  }

  function saveEdit() {
    if (editText.trim()) {
      todos.edit(todo.id, editText);
    }
    editing = false;
  }

  function cancelEdit() {
    editing = false;
  }

  function handleKeydown(e) {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  function focus(node) {
    node.focus();
  }
</script>

<li
  class="group flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-4 py-3 shadow-sm transition hover:shadow-md {todo.completed ? 'opacity-60' : ''}"
>
  <button
    onclick={() => todos.toggle(todo.id)}
    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition {todo.completed
      ? 'border-indigo-500 bg-indigo-500 text-white'
      : 'border-gray-300 hover:border-indigo-400'}"
    aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
  >
    {#if todo.completed}
      <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    {/if}
  </button>

  {#if editing}
    <input
      type="text"
      bind:value={editText}
      onkeydown={handleKeydown}
      onblur={saveEdit}
      class="flex-1 rounded border border-indigo-300 px-2 py-1 text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
      use:focus
    />
  {:else}
    <span
      role="button"
      tabindex="0"
      ondblclick={startEdit}
      class="flex-1 cursor-pointer select-none {todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}"
      title="Double-click to edit"
    >
      {todo.text}
    </span>
  {/if}

  <button
    onclick={() => todos.remove(todo.id)}
    class="shrink-0 rounded p-1 text-gray-300 opacity-0 transition hover:text-red-500 group-hover:opacity-100"
    aria-label="Delete todo"
  >
    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  </button>
</li>
