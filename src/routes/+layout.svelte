<script>
	import '../app.pcss';

	let mobileMenuOpen = false;

	const lines = [
		{ href: '#technologies', label: 'Stack', color: 'bg-line-green text-white' },
		{ href: '#experience', label: 'Experience', color: 'bg-line-red text-white' },
		{ href: '#education', label: 'Education', color: 'bg-line-purple text-white' },
		{ href: '#projects', label: 'Projects', color: 'bg-line-blue text-white' },
		{ href: '#contact', label: 'Contact', color: 'bg-line-yellow text-ink' }
	];
</script>

<header class="fixed top-0 left-0 right-0 z-50 border-b-2 border-ink bg-ground">
	<nav class="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
		<a href="/" class="flex items-center gap-2.5 font-extrabold text-lg tracking-tight">
			<img src="/favicon.ico" alt="" class="w-7 h-7 rounded-md" />
			Jeppzone Studios
		</a>

		<ul class="hidden lg:flex items-center gap-7">
			{#each lines as line, i}
				<li>
					<a href={line.href} class="legend-link">
						<span class="line-num {line.color}" aria-hidden="true">{i + 1}</span>
						{line.label}
					</a>
				</li>
			{/each}
		</ul>

		<button
			class="lg:hidden w-10 h-10 -mr-2 flex items-center justify-center"
			on:click={() => (mobileMenuOpen = !mobileMenuOpen)}
			aria-label="Toggle menu"
			aria-expanded={mobileMenuOpen}
		>
			<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
				{#if mobileMenuOpen}
					<path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
				{:else}
					<path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
				{/if}
			</svg>
		</button>
	</nav>

	{#if mobileMenuOpen}
		<ul class="lg:hidden border-t-2 border-ink px-4 sm:px-8 py-3">
			{#each lines as line, i}
				<li>
					<a href={line.href} class="legend-link py-3" on:click={() => (mobileMenuOpen = false)}>
						<span class="line-num {line.color}" aria-hidden="true">{i + 1}</span>
						{line.label}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</header>

<slot />

<style>
	.legend-link {
		@apply flex items-center gap-2.5 font-semibold hover:underline;
	}
</style>
