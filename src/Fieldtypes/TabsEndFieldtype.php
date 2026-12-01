<?php

namespace Eminos\StatamicTabs\Fieldtypes;

use Statamic\Fields\Fieldtype;

/**
 * Marks where tab rows end. Stores no data and renders nothing in the publish form.
 */
class TabsEndFieldtype extends Fieldtype
{
    protected $categories = ['special'];
    protected $localizable = false;
    protected $validatable = false;
    protected $defaultable = false;

    protected $icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="currentColor" d="M2.28 166.2L24.54 92A13.91 13.91 0 0 1 38 82h84.06a13.91 13.91 0 0 1 13.41 10l21 70H186a6 6 0 0 1 0 12H8a6 6 0 0 1-5.72-7.8M16.06 162H144l-20-66.57A2 2 0 0 0 122.1 94H38a2 2 0 0 0-1.95 1.42ZM214 74a6 6 0 0 1 6 6v100a6 6 0 0 1-12 0V80a6 6 0 0 1 6-6m30 0a6 6 0 0 1 6 6v100a6 6 0 0 1-12 0V80a6 6 0 0 1 6-6"/></svg>';

    public static function title()
    {
        return __('Tabs End');
    }

    public function defaultValue()
    {
        return null;
    }

    public function process($data)
    {
        return null;
    }

    protected function configFieldItems(): array
    {
        return [
            'end_all' => [
                'display' => __('End all tab rows (including nested)'),
                'instructions' => __('Off: ends only the innermost row. Inside a nested tab row, the fields after this continue in the parent tab. On: ends the nested row and the outer row at once, so the fields after this appear outside all tabs.'),
                'type' => 'toggle',
            ],
        ];
    }
}
