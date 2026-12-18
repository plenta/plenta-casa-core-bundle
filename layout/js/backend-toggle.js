/**
 * Reload the object list via Turbo when an object is (un)published.
 *
 * Contao adds an inline "onclick" to toggle operations, which only swaps the icon
 * and sends the request in the background. The front end preview link depends on the
 * published state and is rendered on the server, so the list has to be updated as well.
 *
 * Without the inline handler the link is a regular Turbo visit: Contao toggles the
 * field and redirects back to the list. The handler is removed in the capture phase,
 * i.e. before it would be executed. Event delegation keeps it working after Turbo navigations.
 */
(() => {
    if (window.plentaCasaToggleInitialized) {
        return;
    }

    window.plentaCasaToggleInitialized = true;

    document.addEventListener('click', (event) => {
        event.target.closest?.('a[data-plenta-casa-toggle]')?.removeAttribute('onclick');
    }, true);
})();
