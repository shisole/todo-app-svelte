<script>
  import { getFilteredTodos } from '../stores/todoStore.svelte.js';
  import TodoItem from './TodoItem.svelte';
</script>

{#if getFilteredTodos().length === 0}
  <div class="py-12 text-center text-gray-400">
    <svg class="mx-auto mb-3 h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
    <p>No todos yet. Add one above!</p>
  </div>
{:else}
  <ul class="space-y-2">
    {#each getFilteredTodos() as todo (todo.id)}
      <TodoItem {todo} />
    {/each}
  </ul>
{/if}
