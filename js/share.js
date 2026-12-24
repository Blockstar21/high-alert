// Sends the game's public link: the phone's own share sheet first, then a plain copy, then a screen that shows the link.
// Always the public link from title.js, never the address in the bar, which can be private or inside a frame.
import { TITLE, LINK } from './title.js';
export const canSheet = () => { try { const n = navigator; return !!n.share && (!n.canShare || n.canShare(data())) } catch (_) { return false } };
const data = () => ({ title: TITLE, text: 'Check out ' + TITLE, url: LINK });
// 'shared' | 'closed' (they shut the sheet) | 'busy' (a sheet is already up) | 'no'
export async function sheet() { if (!canSheet()) return 'no'; try { await navigator.share(data()); return 'shared' } catch (e) { return e?.name === 'AbortError' ? 'closed' : e?.name === 'InvalidStateError' ? 'busy' : 'no' } }
// copies the link; field is a text box holding it, for browsers that only allow the older way
export async function copy(field) { try { await navigator.clipboard.writeText(LINK); return true } catch (_) { } try { if (!field) return false; field.focus({ preventScroll: true }); field.select(); field.setSelectionRange?.(0, LINK.length); const ok = document.execCommand('copy'); if (ok) field.blur(); return !!ok } catch (_) { return false } }
