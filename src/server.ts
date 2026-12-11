import { mount } from 'svelte';
import './app.css';
import Server from './Server.svelte';

const app = mount(Server, {
	target: document.getElementById('app')!
});

export default app;
