<script>
  import { filter, getStats, todos } from '../stores/todoStore.svelte.js';

  const filters = ['all', 'active', 'completed'];
</script>

<div class="flex flex-wrap items-center justify-between gap-3 text-sm">
  <span class="text-gray-500">
    {getStats().active} item{getStats().active !== 1 ? 's' : ''} left
  </span>

  <div class="flex gap-1">
    {#each filters as f}
      <button
        onclick={() => filter.set(f)}
        class="rounded-md px-3 py-1.5 font-medium capitalize transition {filter.current === f
          ? 'bg-indigo-100 text-indigo-700'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}"
      >
        {f}
      </button>
    {/each}
  </div>

  {#if getStats().completed > 0}
    <button
      onclick={() => todos.clearCompleted()}
      class="rounded-md px-3 py-1.5 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
    >
      Clear completed
    </button>
  {:else}
    <div class="w-[120px]"></div>
  {/if}
</div>
