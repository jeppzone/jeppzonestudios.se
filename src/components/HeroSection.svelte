<script>
	const stops = [
		{ year: '2013', name: 'Chalmers', via: 'BSc & MSc', href: '#education' },
		{ year: '2018', name: 'Volvo Cars', via: 'via Cygni', href: '#experience' },
		{ year: '2021', name: 'Stena Line', via: 'via Cygni', href: '#experience' },
		{ year: '2023', name: 'Stena Line', via: 'via Jeppzone Studios', href: '#experience', branch: true }
	];
</script>

<section
	id="about"
	class="min-h-[100svh] flex flex-col pt-24 sm:pt-28 pb-14 sm:pb-20"
	aria-labelledby="hero-title"
>
	<div class="flex-1 flex flex-col justify-center pb-10 sm:pb-14">
		<h1
			id="hero-title"
			class="text-[3.4rem] sm:text-8xl xl:text-[8.5rem] font-black tracking-[-0.04em] leading-[0.88]"
		>
			Jesper<br />Olsson Laine
		</h1>

		<p class="mt-8 text-xl sm:text-2xl leading-snug max-w-xl text-pretty">
			Freelance software developer based in Gothenburg. Fullstack, with 8 years of experience
			building and shipping software.
		</p>
		<p class="mt-3 text-ink-soft">Operating as Jeppzone Studios.</p>
	</div>

	<nav aria-label="Career so far">
		<ol class="hero-route">
			{#each stops as stop}
				<li class="stop">
					<a href={stop.href} class="group block">
						<span class="block font-mono text-sm text-ink-soft">{stop.year}</span>
						<span class="block font-extrabold text-lg leading-tight group-hover:underline"
							>{stop.name}</span
						>
						<span class="block text-sm font-semibold text-ink-soft">{stop.via}</span>
					</a>
					{#if stop.branch}
						<a href="#projects" class="branch group" aria-label="Side projects">
							<span class="branch-label group-hover:underline">Side projects</span>
						</a>
					{/if}
				</li>
			{/each}
			<li class="terminus">
				<a href="mailto:jesper@jeppzonestudios.se" class="terminus-sign group">
					<span>Now: open to new projects</span>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
					</svg>
				</a>
			</li>
		</ol>
	</nav>
</section>

<style>
	/* Phones: the line runs down the left edge */
	.hero-route {
		@apply relative flex flex-col gap-4;
	}

	.hero-route::after {
		content: '';
		@apply absolute w-4 rounded-full bg-line-red;
		left: 0.875rem;
		top: 1rem;
		bottom: 2rem;
		animation: draw-down 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	.stop {
		@apply relative pl-16 pt-1;
	}

	.stop::before {
		content: '';
		@apply absolute left-0 top-0 z-10 h-11 w-11 rounded-full border-8 border-ink bg-white;
	}

	.terminus {
		@apply relative z-10;
	}

	.branch {
		@apply hidden;
	}

	/* The line starts with its first stretch already drawn */
	@keyframes draw-down {
		from {
			clip-path: inset(0 0 72% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}

	@keyframes draw-across {
		from {
			clip-path: inset(0 72% 0 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}

	/* Wider screens: one horizontal line, entering from off the page and ending in the terminus */
	@media (min-width: 768px) {
		.hero-route {
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
			gap: 0;
		}

		.hero-route::before {
			content: '';
			@apply absolute h-4 bg-line-red;
			top: 0.875rem;
			left: -100vw;
			width: calc(100vw + 1.375rem);
		}

		.hero-route::after {
			@apply h-4 w-auto;
			top: 0.875rem;
			left: 1.375rem;
			right: 2rem;
			bottom: auto;
			animation-name: draw-across;
		}

		.stop {
			@apply pl-0 pt-16 pr-4;
		}

		.terminus {
			margin-top: -0.5rem;
		}

		/* Blue branch line rising from the 2023 stop toward the projects */
		.branch {
			@apply block absolute;
			left: 1rem;
			bottom: calc(100% - 1.375rem);
			width: 9rem;
			height: 5.5rem;
			border-left: 0.75rem solid theme('colors.line-blue');
			border-top: 0.75rem solid theme('colors.line-blue');
			border-top-left-radius: 1.75rem;
		}

		.branch::after {
			content: '';
			@apply absolute h-7 w-7 rounded-full border-[6px] border-ink bg-white;
			right: -0.875rem;
			top: -1.25rem;
		}

		.branch-label {
			@apply absolute whitespace-nowrap font-extrabold text-line-blue;
			left: 9.5rem;
			top: -1.6rem;
		}
	}
</style>
