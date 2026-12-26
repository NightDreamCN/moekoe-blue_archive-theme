import configHelper from '@shared/config-helper';
import styles from './styles';
import constants from './constants';

const init = async () => {
	if(constants.ignoredWindows.some(w => location.href.includes(w))) return;
	document.documentElement.dataset.theme = 'ba'; // theme sign
	const app = document.querySelector('#app:not([data-v-app])')!;

	chrome.storage.onChanged.addListener((changes, area) => {
		if(area === 'local' && changes['ba-theme-config']) {
			const config = changes['ba-theme-config'].newValue as BAConfig;
			console.log('[ba-theme] ba-theme-config changed, reload styles');
			styles.destroy();
			styles.init(config);
			app.classList.toggle('--ba-auto-hide-player', config.appearance.autoHidePlayer);
			app.classList.toggle('--ba-player-in-full-lyrics', config.appearance.playerInFullLyrics);
		}
	});

	const config = await configHelper.get();
	if(config.appearance.autoHidePlayer) app.classList.add('--ba-auto-hide-player');
	app.classList.toggle('--ba-player-in-full-lyrics', config.appearance.playerInFullLyrics);
	styles.init(config);
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
