import { onAction } from '../core/actions.js';
import { copyText } from '../core/clipboard.js';
import { showMessage } from '../core/message.js';

export function startCopyEmail() {
  onAction('copy-email', async (button) => {
    const { email, done } = button.dataset;
    showMessage((await copyText(email)) ? done : email);
  });
}
