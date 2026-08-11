<script lang="ts">
	import FileUpload from '$lib/components/FileUpload.svelte';
	import TabPanel from '$lib/components/TabPanel.svelte';
	import VirtualList from '$lib/components/VirtualList.svelte';
	import UserCard from '$lib/components/UserCard.svelte';
	import SearchBar from '$lib/components/SearchBar.svelte';
	import { parseInstagramZip } from '$lib/utils/parser';
	import type { InstagramUser, ParseResult, TabType } from '$lib/types';
	import { AlertCircle, RotateCcw } from '@lucide/svelte';

	let parseResult = $state<ParseResult | null>(null);
	let error = $state('');
	let isLoading = $state(false);
	let activeTab = $state<TabType>('non-followers');
	let searchQuery = $state('');

	const tabs = $derived([
		{ id: 'following' as TabType, label: 'Following', count: parseResult?.following.length ?? 0 },
		{ id: 'followers' as TabType, label: 'Followers', count: parseResult?.followers.length ?? 0 },
		{
			id: 'non-followers' as TabType,
			label: "Don't Follow Back",
			count: parseResult?.nonFollowers.length ?? 0
		}
	]);

	const currentList = $derived.by(() => {
		if (!parseResult) return [];
		let list: InstagramUser[];
		switch (activeTab) {
			case 'following':
				list = parseResult.following;
				break;
			case 'followers':
				list = parseResult.followers;
				break;
			case 'non-followers':
				list = parseResult.nonFollowers;
				break;
			default:
				list = [];
		}

		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			list = list.filter((user) => user.username.includes(query));
		}

		return list;
	});

	async function handleFileSelect(file: File) {
		isLoading = true;
		error = '';

		try {
			parseResult = await parseInstagramZip(file);
			activeTab = 'non-followers';
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to parse the zip file.';
			parseResult = null;
		} finally {
			isLoading = false;
		}
	}

	function reset() {
		parseResult = null;
		error = '';
		searchQuery = '';
	}
</script>

<div class="min-h-screen">
	<div class="max-w-4xl mx-auto px-4 py-8 sm:py-12">
		<header class="text-center mb-8 sm:mb-12">
			<h1 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
				Unfollow<span class="text-primary">Checker</span>
			</h1>
			<p class="text-sm sm:text-base text-slate-500 dark:text-slate-400">
				Check who doesn't follow you back on Instagram
			</p>
		</header>

		{#if !parseResult && !isLoading}
			<FileUpload onFileSelect={handleFileSelect} />
		{/if}

		{#if isLoading}
			<div class="flex flex-col items-center justify-center py-16">
				<div class="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
				<p class="text-sm font-medium text-slate-600 dark:text-slate-300">Processing your data...</p>
			</div>
		{/if}

		{#if error}
			<div class="max-w-xl mx-auto p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
				<div class="flex items-start gap-3">
					<AlertCircle size={20} class="text-red-500 shrink-0 mt-0.5" />
					<div class="flex-1">
						<p class="text-sm font-medium text-red-800 dark:text-red-300">{error}</p>
						<button
							onclick={reset}
							class="mt-3 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
						>
							Try again
						</button>
					</div>
				</div>
			</div>
		{/if}

		{#if parseResult}
			<div class="space-y-4">
				<div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
					<div class="flex-1 w-full">
						<SearchBar bind:value={searchQuery} placeholder="Search username..." />
					</div>
					<button
						onclick={reset}
						class="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.1] rounded-xl transition-colors shrink-0"
					>
						<RotateCcw size={14} />
						New Upload
					</button>
				</div>

				<TabPanel bind:activeTab {tabs} />

				<div class="bg-white dark:bg-dark-card border border-slate-200 dark:border-white/[0.06] rounded-2xl overflow-hidden">
					{#if currentList.length === 0}
						<div class="py-16 text-center">
							<p class="text-sm text-slate-500 dark:text-slate-400">
								{searchQuery ? 'No users found matching your search' : 'No users to display'}
							</p>
						</div>
					{:else}
						<div class="divide-y divide-slate-100 dark:divide-white/[0.06]">
							<VirtualList
								items={currentList}
								itemHeight={72}
								containerHeight={500}
							>
								{#snippet renderItem(user, _index)}
									<UserCard {user} />
								{/snippet}
							</VirtualList>
						</div>
					{/if}
				</div>

				<p class="text-center text-xs text-slate-400 dark:text-slate-500 mt-4">
					Showing {currentList.length.toLocaleString()} total entries
				</p>
			</div>
		{/if}
	</div>
</div>
