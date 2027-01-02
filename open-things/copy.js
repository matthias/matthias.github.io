// The copy buttons.
for (const button of document.querySelectorAll("[data-copy]"))
	button.addEventListener("click", async () => {
		button.dataset.label ??= button.textContent;
		let said = "Copied";
		try {
			await navigator.clipboard.writeText(button.dataset.copy);
		} catch {
			getSelection()?.selectAllChildren(button.previousElementSibling);
			said = "Marked";
		}
		button.textContent = said;
		setTimeout(() => {
			button.textContent = button.dataset.label;
		}, 1600);
	});
