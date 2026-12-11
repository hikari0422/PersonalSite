<script lang="ts">
	interface WorkItem {
		name: string;
		href?: string;
		repo?: string;
	}

	const works: WorkItem[] = [
		{
			name: 'Wiki Vision',
			href: 'https://wikivis.benhikari.com',
			repo: 'https://github.com/hikari0422/wiki-vis'
		},
		{
			name: 'HyprCenter',
			repo: 'https://github.com/hikari0422/hypr_center'
		}
	];
</script>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col justify-between px-6 py-16 sm:px-10 sm:py-24">
	<header class="relative pt-8">
		<div class="animate-draw-line absolute top-0 left-0 h-[2px] w-full bg-black"></div>
		<h1 class="animate-fade-up font-[var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-6xl">
			李銘諒
		</h1>
		<p
			class="animate-fade-up mt-2 font-mono text-sm tracking-widest uppercase text-black/60"
			style="animation-delay: 60ms;"
		>
			Lee Ming Liang
		</p>
		<p
			class="animate-fade-up mt-10 text-xl font-normal leading-relaxed sm:text-2xl"
			style="animation-delay: 120ms;"
		>
			台灣五專生，寫程式與做些小工具。
		</p>
	</header>

	<div class="mt-20 space-y-16">
		<section aria-label="Works" class="animate-fade-up" style="animation-delay: 180ms;">
			<div class="mb-4 flex items-center gap-4">
				<h2 class="font-mono text-xs tracking-widest uppercase text-black/50">Works</h2>
				<div class="animate-draw-line h-px flex-1 bg-black/20"></div>
			</div>
			<div class="border-t border-black">
				{#each works as work}
					<div class="row-sweep flex items-center justify-between border-b border-black/15 py-5">
						<span class="text-lg font-medium tracking-tight">{work.name}</span>

						<div class="flex items-center gap-5">
							{#if work.href}
								<a
									href={work.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${work.name} Website`}
									class="text-black/50 transition-colors hover:text-black"
								>
									<svg
										class="h-5 w-5"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.75"
										stroke-linecap="round"
										stroke-linejoin="round"
										aria-hidden="true"
									>
										<circle cx="12" cy="12" r="10" />
										<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
										<path d="M2 12h20" />
									</svg>
								</a>
							{/if}

							{#if work.repo}
								<a
									href={work.repo}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${work.name} Source Code`}
									class="text-black/50 transition-colors hover:text-black"
								>
									<svg
										class="h-5 w-5"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="1.75"
										stroke-linecap="round"
										stroke-linejoin="round"
										aria-hidden="true"
									>
										<path d="m18 16 4-4-4-4" />
										<path d="m6 8-4 4 4 4" />
										<path d="m14.5 4-5 16" />
									</svg>
								</a>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</section>

		<nav aria-label="Social Links" class="animate-fade-up" style="animation-delay: 240ms;">
			<div class="mb-4 flex items-center gap-4">
				<h2 class="font-mono text-xs tracking-widest uppercase text-black/50">Links</h2>
				<div class="animate-draw-line h-px flex-1 bg-black/20"></div>
			</div>
			<div class="border-t border-black">
				<a
					href="https://github.com/hikari0422"
					target="_blank"
					rel="noopener noreferrer"
					class="row-sweep group flex items-center justify-between border-b border-black/15 py-5"
				>
					<span class="flex items-center gap-3 text-lg font-medium tracking-tight">
						<svg
							class="h-5 w-5"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path
								d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
							/>
							<path d="M9 18c-4.51 2-5-2-7-2" />
						</svg>
						GitHub
					</span>
					<svg
						class="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="square"
						stroke-linejoin="miter"
						aria-hidden="true"
					>
						<path d="M7 17 17 7" />
						<path d="M8 7h9v9" />
					</svg>
				</a>

				<a
					href="https://benhikari.com"
					target="_blank"
					rel="noopener noreferrer"
					class="row-sweep group flex items-center justify-between border-b border-black/15 py-5"
				>
					<span class="flex items-center gap-3 text-lg font-medium tracking-tight">
						<svg
							class="h-5 w-5"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<circle cx="12" cy="12" r="10" />
							<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
							<path d="M2 12h20" />
						</svg>
						benhikari.com
					</span>
					<svg
						class="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="square"
						stroke-linejoin="miter"
						aria-hidden="true"
					>
						<path d="M7 17 17 7" />
						<path d="M8 7h9v9" />
					</svg>
				</a>
			</div>
		</nav>
	</div>
</main>
