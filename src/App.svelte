<script>
  import TodoForm from './components/TodoForm.svelte';
  import TodoList from './components/TodoList.svelte';
  import TodoFilters from './components/TodoFilters.svelte';
  import { getStats } from './stores/todoStore.svelte.js';
</script>

<div class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
  <div class="mx-auto max-w-xl px-4 py-12">
    <header class="mb-8 text-center">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900">
        Todo App
      </h1>
      <p class="mt-2 text-gray-500">Stay organized, get things done</p>
    </header>

    <div class="space-y-6">
      <TodoForm />

      <div class="rounded-xl border border-gray-200 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
        <TodoList />

        {#if getStats().total > 0}
          <div class="mt-4 border-t border-gray-100 pt-4">
            <TodoFilters />
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>
