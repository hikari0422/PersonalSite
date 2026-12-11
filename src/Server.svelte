<script lang="ts">
	interface Service {
		name: string;
		url: string;
		port: number;
		icon: 'immich' | 'desktop' | 'cockpit' | 'wakapi' | 'nextcloud' | 'tgvsync';
	}

	const services: Service[] = [
		{ name: 'Immich', url: 'http://server.benhikari.com:2283', port: 2283, icon: 'immich' },
		{ name: '遠端桌面', url: 'https://server.benhikari.com:8444', port: 8444, icon: 'desktop' },
		{ name: 'Cockpit', url: 'http://server.benhikari.com:9090', port: 9090, icon: 'cockpit' },
		{ name: 'Wakapi', url: 'http://server.benhikari.com:3000', port: 3000, icon: 'wakapi' },
		{ name: 'Nextcloud', url: 'http://server.benhikari.com:1672', port: 1672, icon: 'nextcloud' },
		{ name: 'TGVSync', url: 'http://server.benhikari.com:1982', port: 1982, icon: 'tgvsync' }
	];
</script>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col justify-between px-6 py-16 sm:px-10 sm:py-24">
	<header class="relative pt-8">
		<div class="animate-draw-line absolute top-0 left-0 h-[2px] w-full bg-black"></div>
		<h1 class="animate-fade-up font-[var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
			Server
		</h1>
		<p
			class="animate-fade-up mt-2 font-mono text-sm tracking-wide text-black/60"
			style="animation-delay: 60ms;"
		>
			server.benhikari.com
		</p>
	</header>

	<nav
		aria-label="Self-hosted services"
		class="animate-fade-up mt-16 border-t border-black"
		style="animation-delay: 120ms;"
	>
		{#each services as service}
			<a
				href={service.url}
				target="_blank"
				rel="noopener noreferrer"
				class="row-sweep group flex items-center justify-between border-b border-black/15 py-5"
			>
				<span class="flex items-center gap-4">
					{#if service.icon === 'immich'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<rect width="18" height="18" x="3" y="3" rx="2" />
							<circle cx="9" cy="9" r="2" />
							<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
						</svg>
					{:else if service.icon === 'desktop'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<rect width="20" height="14" x="2" y="3" rx="2" />
							<path d="M8 21h8" />
							<path d="M12 17v4" />
						</svg>
					{:else if service.icon === 'cockpit'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 14l4-4" />
							<path d="M3.34 19a10 10 0 1 1 17.32 0" />
						</svg>
					{:else if service.icon === 'wakapi'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<circle cx="12" cy="12" r="10" />
							<polyline points="12 6 12 12 16 14" />
						</svg>
					{:else if service.icon === 'nextcloud'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
						</svg>
					{:else if service.icon === 'tgvsync'}
						<svg
							class="h-5 w-5 shrink-0"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
							<path d="M21 3v5h-5" />
							<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
							<path d="M8 16H3v5" />
						</svg>
					{/if}
					<span class="text-lg font-medium tracking-tight">{service.name}</span>
				</span>

				<span class="flex items-center gap-4">
					<span class="font-mono text-sm text-black/50 group-hover:text-black">:{service.port}</span>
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
				</span>
			</a>
		{/each}
	</nav>
</main>
