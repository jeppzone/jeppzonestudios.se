<script>
	const projects = [
		{
			name: 'PickemSZN',
			href: 'https://pickemszn.com',
			label: "PickemSZN — NFL Pick'em Platform",
			text: "NFL pick'em platform. Compete with friends across the season."
		},
		{
			name: 'Quizter',
			href: 'https://quizter.jeppzonestudios.se',
			label: 'Quizter — Quiz Application',
			text: 'Interactive quiz app for learning and entertainment.'
		},
		{
			name: 'fyndar.se',
			href: 'https://fyndar.se',
			label: 'fyndar.se — Swedish Marketplace Aggregator',
			text: 'Swedish marketplace aggregator. Built together with a colleague.'
		},
		{
			name: 'formtorget.se',
			href: 'https://formtorget.se',
			label: 'formtorget.se — Marketplace for Swedish Handicraft',
			text: 'Marketplace for Swedish handicraft. Buy handmade products directly from the makers. One of four cofounders.'
		}
	];
</script>

<section id="projects" class="pt-24 sm:pt-32" aria-labelledby="projects-title">
	<h2 id="projects-title" class="line-sign bg-line-blue"><span class="line-num">4</span>Projects</h2>

	<ol class="route pt-12 space-y-10 [--line:theme(colors.line-blue)]">
		{#each projects as project}
			<li class="pt-0.5">
				<a
					href={project.href}
					rel="noopener noreferrer"
					class="group block max-w-[65ch]"
					aria-label={project.label}
				>
					<h3
						class="flex items-center gap-2 text-2xl font-black tracking-tight group-hover:text-line-blue group-hover:underline"
					>
						{project.name}
						<svg
							class="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.75"
							aria-hidden="true"
						>
							<path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M9 7h8v8" />
						</svg>
					</h3>
					<p class="mt-1 text-lg leading-relaxed">{project.text}</p>
				</a>
			</li>
		{/each}
	</ol>
</section>
