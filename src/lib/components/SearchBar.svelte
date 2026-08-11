<script lang="ts">
	import { Search, X } from '@lucide/svelte';

	let {
		value = $bindable(''),
		placeholder = 'Search username...'
	}: {
		value: string;
		placeholder?: string;
	} = $props();

	let inputEl: HTMLInputElement;

	function clear() {
		value = '';
		inputEl?.focus();
	}
</script>

<div class="relative w-full max-w-md">
	<Search
		size={16}
		class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none"
	/>

	<input
		bind:this={inputEl}
		type="text"
		{placeholder}
		bind:value
		class="w-full pl-10 pr-10 py-2.5 text-sm font-medium bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] rounded-xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
	/>

	{#if value}
		<button
			onclick={clear}
			class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
			aria-label="Clear search"
		>
			<X size={16} />
		</button>
	{/if}
</div>
