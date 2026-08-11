<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<title>Unfollow Checker - Check Who Doesn't Follow You Back</title>
	<meta name="description" content="Check who doesn't follow you back on Instagram. Free, open-source, no login required." />
</svelte:head>

<div class="min-h-screen bg-white dark:bg-dark-bg text-slate-900 dark:text-slate-50">
	{@render children()}
</div>
