/**
 * Application entry. Loads bootstrap and mounts the top-level SPA component.
 */
require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import AppMain from './AppMain.jsx';

// Mount the SPA into the Blade view's <div id="app"></div>
if (document.getElementById('app')) {
	ReactDOM.render(<AppMain />, document.getElementById('app'));
}
