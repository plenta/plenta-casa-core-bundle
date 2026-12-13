/**
 * Image gallery modal for the object list in the Contao back end.
 *
 * Opens a native <dialog> when an element with the class "plenta-casa-gallery-trigger"
 * is clicked. The images are read from its data-images attribute (JSON list of {src, alt}).
 * Event delegation keeps it working after Turbo navigations in the back end.
 */
(() => {
    if (window.plentaCasaGalleryInitialized) {
        return;
    }

    window.plentaCasaGalleryInitialized = true;

    let dialog = null;
    let images = [];
    let index = 0;

    const createDialog = () => {
        const el = document.createElement('dialog');
        el.className = 'plenta-casa-gallery';
        el.innerHTML = `
            <div class="plenta-casa-gallery__header">
                <span class="plenta-casa-gallery__title"></span>
                <button type="button" class="plenta-casa-gallery__close" aria-label="Schließen" title="Schließen">&times;</button>
            </div>
            <div class="plenta-casa-gallery__stage">
                <button type="button" class="plenta-casa-gallery__nav plenta-casa-gallery__nav--prev" aria-label="Vorheriges Bild" title="Vorheriges Bild"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
                <img class="plenta-casa-gallery__image" src="" alt="">
                <button type="button" class="plenta-casa-gallery__nav plenta-casa-gallery__nav--next" aria-label="Nächstes Bild" title="Nächstes Bild"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>
            </div>
            <div class="plenta-casa-gallery__counter"></div>
        `;

        el.querySelector('.plenta-casa-gallery__close').addEventListener('click', () => el.close());
        el.querySelector('.plenta-casa-gallery__nav--prev').addEventListener('click', () => show(index - 1));
        el.querySelector('.plenta-casa-gallery__nav--next').addEventListener('click', () => show(index + 1));

        // Click on the backdrop closes the dialog
        el.addEventListener('click', (event) => {
            if (event.target === el) {
                el.close();
            }
        });

        el.addEventListener('keydown', (event) => {
            if ('ArrowLeft' === event.key) {
                event.preventDefault();
                show(index - 1);
            } else if ('ArrowRight' === event.key) {
                event.preventDefault();
                show(index + 1);
            }
        });

        el.addEventListener('close', () => {
            el.querySelector('.plenta-casa-gallery__image').removeAttribute('src');
        });

        document.body.appendChild(el);

        return el;
    };

    const preload = (i) => {
        if (images.length > 1) {
            const image = new Image();
            image.src = images[(i + images.length) % images.length].src;
        }
    };

    const show = (i) => {
        if (!images.length) {
            return;
        }

        index = (i + images.length) % images.length;

        const img = dialog.querySelector('.plenta-casa-gallery__image');
        img.src = images[index].src;
        img.alt = images[index].alt || '';

        dialog.querySelector('.plenta-casa-gallery__counter').textContent = `${index + 1} / ${images.length}`;
        preload(index + 1);
    };

    const open = (trigger) => {
        try {
            images = JSON.parse(trigger.dataset.images || '[]');
        } catch (e) {
            images = [];
        }

        if (!images.length) {
            return;
        }

        // Turbo may replace the body, so check that the dialog is still part of the document
        if (!dialog || !dialog.isConnected) {
            dialog = createDialog();
        }

        dialog.querySelector('.plenta-casa-gallery__title').textContent = trigger.dataset.title || '';
        dialog.classList.toggle('plenta-casa-gallery--single', images.length < 2);

        show(0);
        dialog.showModal();
    };

    document.addEventListener('click', (event) => {
        const trigger = event.target.closest('.plenta-casa-gallery-trigger');

        if (!trigger) {
            return;
        }

        event.preventDefault();
        open(trigger);
    });
})();
