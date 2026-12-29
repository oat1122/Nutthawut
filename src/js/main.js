// Starts everything that is on every page. What only one page needs is in js/pages.
import { startLanguage } from './core/language.js';
import { startCopyEmail } from './shell/copy-email.js';
import { startOverlays } from './shell/overlay.js';
import { startSearch } from './shell/search.js';
import { startSidebar } from './shell/sidebar.js';
import { startTabs } from './shell/tabs.js';
import { startTheme } from './shell/theme.js';
import { startViewer } from './shell/viewer.js';

startLanguage();
startTheme();
startOverlays();
startSidebar();
startTabs();
startSearch();
startViewer();
startCopyEmail();
