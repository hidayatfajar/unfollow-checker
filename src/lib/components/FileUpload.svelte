<script lang="ts">
	import { Upload, FileArchive, Loader2 } from '@lucide/svelte';

	let { onFileSelect }: { onFileSelect: (file: File) => void } = $props();

	let isDragging = $state(false);
	let fileName = $state('');
	let isLoading = $state(false);

	function handleDragOver(e: DragEvent) {
		e.preventDefault();
		isDragging = true;
	}

	function handleDragLeave() {
		isDragging = false;
	}

	function handleDrop(e: DragEvent) {
		e.preventDefault();
		isDragging = false;

		const files = e.dataTransfer?.files;
		if (files && files.length > 0) {
			validateAndSelect(files[0]);
		}
	}

	function handleFileInput(e: Event) {
		const target = e.target as HTMLInputElement;
		const files = target.files;
		if (files && files.length > 0) {
			validateAndSelect(files[0]);
		}
	}

	function validateAndSelect(file: File) {
		if (!file.name.endsWith('.zip')) {
			alert('Please select a .zip file');
			return;
		}

		fileName = file.name;
		isLoading = true;
		onFileSelect(file);
	}

	export function setLoading(state: boolean) {
		isLoading = state;
	}
</script>

<div
	role="presentation"
	aria-label="File upload zone"
	class="relative w-full max-w-xl mx-auto"
	ondragover={handleDragOver}
	ondragleave={handleDragLeave}
	ondrop={handleDrop}
>
	<label
		for="file-upload"
		class="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300
			{isDragging
			? 'border-primary bg-primary/5 scale-[1.02]'
			: 'border-slate-300 dark:border-slate-600 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-white/[0.02]'}
			{isLoading ? 'pointer-events-none opacity-70' : ''}"
	>
		<input
			type="file"
			id="file-upload"
			accept=".zip"
			class="hidden"
			onchange={handleFileInput}
			disabled={isLoading}
		/>

		{#if isLoading}
			<Loader2 size={48} class="text-primary animate-spin mb-4" />
			<p class="text-sm font-medium text-slate-600 dark:text-slate-300">
				Processing {fileName}...
			</p>
			<p class="text-xs text-slate-400 dark:text-slate-500 mt-1">
				This may take a moment for large files
			</p>
		{:else}
			<div class="flex flex-col items-center">
				{#if fileName}
					<FileArchive size={48} class="text-primary mb-4" />
					<p class="text-sm font-medium text-slate-700 dark:text-slate-200">
						{fileName}
					</p>
					<p class="text-xs text-slate-400 dark:text-slate-500 mt-1">
						Click or drop to replace
					</p>
				{:else}
					<Upload size={48} class="text-slate-400 dark:text-slate-500 mb-4" />
					<p class="text-sm font-medium text-slate-600 dark:text-slate-300">
						Drop your Instagram zip here
					</p>
					<p class="text-xs text-slate-400 dark:text-slate-500 mt-1">
						or click to browse
					</p>
					<p class="text-xs text-slate-400 dark:text-slate-500 mt-3">
						Accepts .zip files from Instagram data download
					</p>
				{/if}
			</div>
		{/if}
	</label>
</div>
