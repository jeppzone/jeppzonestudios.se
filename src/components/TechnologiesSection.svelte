<section id="technologies" class="pt-24 sm:pt-32" aria-labelledby="technologies-title">
	<h2 id="technologies-title" class="line-sign bg-line-green"><span class="line-num">1</span>Stack</h2>

	<ol class="route pt-12 space-y-9 [--line:theme(colors.line-green)]">
		<li class="stack-row">
			<h3 class="stack-category">Backend</h3>
			<p class="stack-items">C# .NET, Node.js, Python</p>
		</li>
		<li class="stack-row">
			<h3 class="stack-category">Frontend</h3>
			<p class="stack-items">Svelte, React, Tailwind CSS</p>
		</li>
		<li class="stack-row">
			<h3 class="stack-category">DevOps</h3>
			<p class="stack-items">Docker, Kubernetes, Azure</p>
		</li>
		<li class="stack-row">
			<h3 class="stack-category">Data</h3>
			<p class="stack-items">SQL Server, Elasticsearch, Redis</p>
		</li>
	</ol>
</section>

<style>
	.stack-row {
		@apply flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-0 pt-1;
	}

	.stack-category {
		@apply font-semibold text-ink-soft sm:w-40 shrink-0;
	}

	.stack-items {
		@apply text-xl sm:text-2xl font-extrabold tracking-tight;
	}
</style>
