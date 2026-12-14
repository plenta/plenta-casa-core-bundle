import { Application, Controller } from '@hotwired/stimulus';

/**
 * Navigation for the image gallery in the object list of the Contao back end.
 *
 * The markup is loaded on click as a Turbo stream into the dialog outlet of the core,
 * opening and closing is handled by the "contao--dialog" controller.
 */
class GalleryController extends Controller {
    static targets = ['image', 'current'];

    connect() {
        this.show(0);
    }

    previous() {
        this.show(this.index - 1);
    }

    next() {
        this.show(this.index + 1);
    }

    show(index) {
        const count = this.imageTargets.length;

        if (count < 2) {
            return;
        }

        this.index = (index + count) % count;

        this.imageTargets.forEach((image, i) => {
            image.hidden = i !== this.index;
        });

        this.currentTarget.textContent = this.index + 1;

        // Preload the next image only
        this.imageTargets[(this.index + 1) % count].loading = 'eager';
    }
}

// The Stimulus application of the Contao back end is not exposed, so we need our own
Application.start().register('plenta-casa--gallery', GalleryController);
