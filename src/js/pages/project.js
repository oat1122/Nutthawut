import { startDataFlow } from './project/data-flow.js';
import { startFolderExplorer } from './project/folder-explorer.js';
import { startShowcase } from './project/showcase.js';
import { startViewer } from '../shell/viewer.js';

startShowcase();
startDataFlow();
startFolderExplorer();
startViewer();
