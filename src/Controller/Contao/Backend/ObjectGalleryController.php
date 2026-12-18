<?php

declare(strict_types=1);

/*
 * @package       Plenta Casa Core Bundle
 * @copyright     Copyright (c) 2026, Plenta.io
 * @author        Plenta.io <https://plenta.io>
 * @license       commercial
 */

namespace Plenta\CasaCoreBundle\Controller\Contao\Backend;

use Contao\CoreBundle\Controller\Backend\AbstractBackendController;
use Contao\CoreBundle\Security\ContaoCorePermissions;
use Contao\CoreBundle\Security\DataContainer\ReadAction;
use Plenta\CasaCoreBundle\Helper\ObjectGalleryHelper;
use Plenta\CasaCoreBundle\Model\ObjectModel;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Loads the image gallery of a single object into the dialog outlet of the back end.
 */
#[Route(
    '%contao.backend.route_prefix%/plentacasa_object/{id}/gallery',
    name: 'plenta_casa_object_gallery.stream',
    requirements: ['id' => '\d+'],
    defaults: ['_scope' => 'backend'],
    methods: ['GET'],
    condition: "'text/vnd.turbo-stream.html' in request.getAcceptableContentTypes()",
)]
class ObjectGalleryController extends AbstractBackendController
{
    public function __construct(private readonly ObjectGalleryHelper $galleryHelper)
    {
    }

    public function __invoke(int $id): Response
    {
        $this->initializeContaoFramework();

        if (null === $object = ObjectModel::findById($id)) {
            throw $this->createNotFoundException();
        }

        $row = $object->row();

        $this->denyAccessUnlessGranted(ContaoCorePermissions::DC_PREFIX.'tl_pcasa_object', new ReadAction('tl_pcasa_object', $row));

        return $this->render('@Contao/Backend/plentacasa_gallery.stream.html.twig', [
            'object_title' => $object->title,
            'figures' => $this->galleryHelper->getFigures($row),
        ]);
    }
}
