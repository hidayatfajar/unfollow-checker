<script lang="ts">
	import type { TabType } from '$lib/types';

	let {
		activeTab = $bindable('non-followers'),
		tabs
	}: {
		activeTab: TabType;
		tabs: Array<{ id: TabType; label: string; count: number }>;
	} = $props();
</script>

<div class="flex gap-1 p-1 bg-slate-100 dark:bg-white/[0.05] rounded-xl">
	{#each tabs as tab}
		<button
			onclick={() => (activeTab = tab.id)}
			class="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
				{activeTab === tab.id
				? 'bg-primary text-white shadow-md'
				: 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-white/[0.05]'}"
		>
			{tab.label}
			<span
				class="ml-1.5 px-1.5 py-0.5 text-xs rounded-full
					{activeTab === tab.id
					? 'bg-white/20 text-white'
					: 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}"
			>
				{tab.count.toLocaleString()}
			</span>
		</button>
	{/each}
</div>
