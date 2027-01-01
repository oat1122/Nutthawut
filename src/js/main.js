// Starts everything that is on every page. What only one page needs is in js/pages.
import { startLanguage } from './core/language.js';
import { startCopyEmail } from './shell/copy-email.js';
import { startOverlays } from './shell/overlay.js';
import { startSearch } from './shell/search.js';
import { startSidebar } from './shell/sidebar.js';
import { startSkeleton } from './shell/skeleton.js';
import { startTabs } from './shell/tabs.js';
import { startTheme } from './shell/theme.js';

startSkeleton();
startLanguage();
startTheme();
startOverlays();
startSidebar();
startTabs();
startSearch();
startCopyEmail();
