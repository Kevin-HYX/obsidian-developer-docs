import { Plugin, Notice } from 'obsidian';

export default class MyPlugin extends Plugin {
	async onload() {
		console.log('loading plugin');

		// This creates an icon in the left ribbon.
		const ribbonIconEl = this.addRibbonIcon('dice', 'Sample Plugin', (evt: MouseEvent) => {
			// Called when the user clicks the icon.
			new Notice('This is a notice!');
		});

		// This adds a simple command that can be triggered anywhere
		this.addCommand({
			id: 'open-sample-modal-simple',
			name: 'Open sample modal (simple)',
			callback: () => {
				new Notice('Simple Modal Opened');
			}
		});
	}

	onunload() {
		console.log('unloading plugin');
	}
}
