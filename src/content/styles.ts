import clickEffect from '../shared/click-effect';
import constants from './constants';

const basePath = chrome.runtime.getURL('');

const destroyStyleSheet = (id: string) => document.getElementById(id)?.remove();
const injectStyleSheet = (path: string, id: string) => {
	destroyStyleSheet(id);
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.id = id;
	link.href = path;
	document.head.appendChild(link);
}

const destoryStyle = (id: string) => document.getElementById(id)?.remove();
const injectStyle = (content: string, id: string) => {
	destoryStyle(id);
	const style = document.createElement('style');
	style.id = id;
	style.innerText = content;
	document.head.appendChild(style);
}

const generateStyle = (cfg: BAConfig) => {
	let base = `/* dynamic inject from ba-theme */
	#app { }`;
	if(cfg.appearance.wallpaper) {
		const wallpaperPath = cfg.appearance.wallpaper.match(/\/|\\/g)?.length! > 0?
			  cfg.appearance.wallpaper: `${basePath}assets/wallpaper/${cfg.appearance.wallpaper}`;
		const wallpaperSize = {
			'cover': 'cover',
			'contain': 'contain',
			'fill': '100% 100%'
		}[cfg.appearance.wallpaperSize] || 'cover';
		base += `html[data-theme="ba"] {
			--ba-back-image: url('${wallpaperPath}');
			--ba-back-size: ${wallpaperSize};
		}`;
	}
	return base;
}

const init = (cfg: BAConfig) => {
	injectStyleSheet(`${basePath}css/index.css`, constants.mainStyleSheetId);
	injectStyle(generateStyle(cfg), constants.overrideStyleId);
	if(cfg.appearance.customFonts) injectStyleSheet(`${basePath}assets/fonts/index.css`, constants.fontStyleSheetId);
	if(cfg.appearance.clickEffect.enable) clickEffect.init(cfg.appearance.clickEffect.config);
}

const destroy = () => {
	destroyStyleSheet(constants.mainStyleSheetId);
	destroyStyleSheet(constants.fontStyleSheetId);
	destoryStyle(constants.overrideStyleId);
	clickEffect.destroy();
}

export default {
	init, destroy
}
