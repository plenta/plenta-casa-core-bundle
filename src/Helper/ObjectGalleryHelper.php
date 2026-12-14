<?php

declare(strict_types=1);

/**
 * @copyright     Copyright (c) 2026, Plenta.io
 * @author        Plenta.io <https://plenta.io>
 * @license       commercial
 */

namespace Plenta\CasaCoreBundle\Helper;

use Contao\CoreBundle\Image\Studio\Figure;
use Contao\CoreBundle\Image\Studio\Studio;
use Contao\FilesModel;
use Contao\StringUtil;

class ObjectGalleryHelper
{
    public function __construct(private readonly Studio $studio)
    {
    }

    /**
     * Returns the UUIDs of the cover, gallery and floor plan images without accessing
     * the database or the file system, so it is safe to be called for each list record.
     *
     * @param array<string, mixed> $row
     *
     * @return list<string>
     */
    public function getUuids(array $row): array
    {
        $uuids = [
            $row['singleSRC'] ?? null,
            ...StringUtil::deserialize($row['multiSRC'] ?? null, true),
            ...StringUtil::deserialize($row['floorPlansSRC'] ?? null, true),
        ];

        return array_values(array_unique(array_filter($uuids, static fn (mixed $uuid): bool => \is_string($uuid) && '' !== $uuid)));
    }

    /**
     * Builds the figures of a single object. Do not call this for lists of objects.
     *
     * @param array<string, mixed> $row
     *
     * @return list<Figure>
     */
    public function getFigures(array $row): array
    {
        $builder = $this->studio->createFigureBuilder()->setSize([1600, 1200, 'box']);
        $figures = [];

        foreach (FilesModel::findMultipleByUuids($this->getUuids($row)) ?? [] as $file) {
            if (null !== $figure = $builder->fromFilesModel($file)->buildIfResourceExists()) {
                $figures[] = $figure;
            }
        }

        return $figures;
    }
}
