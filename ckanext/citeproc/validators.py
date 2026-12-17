import json

from typing import Any, Dict

from ckan.plugins.toolkit import Invalid, _

from ckanext.citeproc.logic.action import _get_plugin


def load_citation_label_mapping(value: Any) -> Dict[str, Any]:
    if isinstance(value, dict):
        return value
    if not value:
        return {}
    return json.loads(value)


def citation_style_loaded(value: Any) -> Any:
    citation_styles = _get_plugin().citation_styles
    has_style = False
    for citation_style in citation_styles:
        if (
          'label' in citation_style and
          citation_style['label'].lower() == value.lower()
        ):
            has_style = True
            break
        if citation_style['type'].lower() == value.lower():
            has_style = True
            break
    if not has_style:
        raise Invalid(_('Citation style "%s" not supported.') % value)
    return value
