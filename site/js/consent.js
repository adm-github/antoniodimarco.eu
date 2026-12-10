// Google Analytics is loaded only after the visitor accepts.
(function () {
	var ID = 'G-6J1FW0PGJY';
	var KEY = 'analytics-consent';
	var banner = document.getElementById('consent');
	var loaded = false;

	function read() {
		try { return localStorage.getItem(KEY); } catch (e) { return null; }
	}

	function save(value) {
		try { localStorage.setItem(KEY, value); } catch (e) {}
	}

	function loadAnalytics() {
		window['ga-disable-' + ID] = false;
		if (loaded) return;
		loaded = true;
		window.dataLayer = window.dataLayer || [];
		window.gtag = function () { window.dataLayer.push(arguments); };
		window.gtag('js', new Date());
		window.gtag('config', ID);
		var script = document.createElement('script');
		script.async = true;
		script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
		document.head.appendChild(script);
	}

	// Stops tracking and removes the Analytics cookies set by an earlier "Accept".
	function disableAnalytics() {
		window['ga-disable-' + ID] = true;
		var domain = location.hostname.replace(/^www\./, '');
		document.cookie.split(';').forEach(function (cookie) {
			var name = cookie.split('=')[0].trim();
			if (name.indexOf('_ga') !== 0) return;
			var expired = name + '=; Max-Age=0; path=/';
			document.cookie = expired;
			document.cookie = expired + '; domain=.' + domain;
		});
	}

	function choose(value) {
		save(value);
		banner.hidden = true;
		if (value === 'granted') loadAnalytics();
		else disableAnalytics();
	}

	document.getElementById('consent-accept').onclick = function () { choose('granted'); };
	document.getElementById('consent-decline').onclick = function () { choose('denied'); };
	document.getElementById('consent-settings').onclick = function (event) {
		event.preventDefault();
		banner.hidden = false;
	};

	var choice = read();
	if (choice === 'granted') loadAnalytics();
	else if (choice !== 'denied') banner.hidden = false;
})();
