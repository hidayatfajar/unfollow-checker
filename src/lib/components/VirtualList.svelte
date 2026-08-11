<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { InstagramUser } from '$lib/types';

	let {
		items,
		itemHeight = 72,
		containerHeight = 500,
		renderItem
	}: {
		items: InstagramUser[];
		itemHeight?: number;
		containerHeight?: number;
		renderItem: Snippet<[InstagramUser, number]>;
	} = $props();

	let scrollTop = $state(0);
	let containerEl: HTMLDivElement | null = $state(null);

	const totalHeight = $derived(items.length * itemHeight);
	const startIndex = $derived(Math.floor(scrollTop / itemHeight));
	const visibleCount = $derived(Math.ceil(containerHeight / itemHeight) + 2);
	const endIndex = $derived(Math.min(startIndex + visibleCount, items.length));
	const visibleItems = $derived(items.slice(startIndex, endIndex));
	const offsetY = $derived(startIndex * itemHeight);

	function handleScroll(e: Event) {
		const target = e.target as HTMLDivElement;
		scrollTop = target.scrollTop;
	}
</script>

<div
	bind:this={containerEl}
	class="virtual-list overflow-y-auto"
	style="height: {containerHeight}px;"
	onscroll={handleScroll}
>
	<div class="relative" style="height: {totalHeight}px;">
		<div class="absolute left-0 right-0" style="transform: translateY({offsetY}px);">
			{#each visibleItems as item, i (startIndex + i)}
				<div style="height: {itemHeight}px;">
					{@render renderItem(item, startIndex + i)}
				</div>
			{/each}
		</div>
	</div>
</div>
