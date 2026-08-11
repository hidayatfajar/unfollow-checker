<script lang="ts">
	import { ExternalLink } from '@lucide/svelte';
	import type { InstagramUser } from '$lib/types';

	let { user }: { user: InstagramUser } = $props();

	function getInitials(username: string): string {
		return username.slice(0, 2).toUpperCase();
	}

	function getAvatarColor(username: string): string {
		const colors = [
			'bg-rose-500',
			'bg-purple-500',
			'bg-blue-500',
			'bg-cyan-500',
			'bg-emerald-500',
			'bg-amber-500',
			'bg-pink-500',
			'bg-indigo-500'
		];
		const index = username.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
		return colors[index];
	}
</script>

<div class="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors">
	<div
		class="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 {getAvatarColor(user.username)}"
	>
		{getInitials(user.username)}
	</div>

	<div class="flex-1 min-w-0">
		<a
			href={user.profileUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-primary dark:hover:text-primary transition-colors truncate block"
		>
			@{user.username}
		</a>
	</div>

	<a
		href={user.profileUrl}
		target="_blank"
		rel="noopener noreferrer"
		class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors shrink-0"
	>
		Check Profile
		<ExternalLink size={12} />
	</a>
</div>
