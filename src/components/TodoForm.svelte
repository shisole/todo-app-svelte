<script>
  import { todos } from '../stores/todoStore.svelte.js';

  let text = $state('');

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim()) {
      todos.add(text);
      text = '';
    }
  }
</script>

<form onsubmit={handleSubmit} class="flex gap-3">
  <input
    type="text"
    bind:value={text}
    placeholder="What needs to be done?"
    class="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
  />
  <button
    type="submit"
    disabled={!text.trim()}
    class="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-indigo-700 active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-40"
  >
    Add
  </button>
</form>
