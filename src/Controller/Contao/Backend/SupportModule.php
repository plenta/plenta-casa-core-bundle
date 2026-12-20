<?php

declare(strict_types=1);

/*
 * @package       Plenta Casa Core Bundle
 * @copyright     Copyright (c) 2026, Plenta.io
 * @author        Plenta.io <https://plenta.io>
 * @license       commercial
 */

namespace Plenta\CasaCoreBundle\Controller\Contao\Backend;

use Contao\BackendModule;
use Contao\CoreBundle\Exception\RedirectResponseException;

/**
 * Redirects direct calls of ?do=plentacasa_support to the Plenta contact page.
 * The menu item itself links there directly (see BackendMenuListener).
 */
class SupportModule extends BackendModule
{
    public const SUPPORT_URL = 'https://plenta.io/kontakt';

    public function generate(): string
    {
        throw new RedirectResponseException(self::SUPPORT_URL);
    }

    protected function compile(): void
    {
    }
}
