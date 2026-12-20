<?php

declare(strict_types=1);

/*
 * @package       Plenta Casa Core Bundle
 * @copyright     Copyright (c) 2026, Plenta.io
 * @author        Plenta.io <https://plenta.io>
 * @license       commercial
 */

namespace Plenta\CasaCoreBundle\Controller\Contao\Backend;

use Contao\CoreBundle\Controller\AbstractController;
use Contao\CoreBundle\Security\ContaoCorePermissions;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('%contao.backend.route_prefix%/plentacasa_support', name: self::class, defaults: ['_scope' => 'backend'])]
class SupportController extends AbstractController
{
    public const SUPPORT_URL = 'https://plentacasa.com/kontakt';

    public function __invoke(): RedirectResponse
    {
        $this->denyAccessUnlessGranted(ContaoCorePermissions::USER_CAN_ACCESS_MODULE, 'plentacasa_support');

        return $this->redirect(self::SUPPORT_URL);
    }
}
