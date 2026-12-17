from typing import cast
from ckan.types import Schema, Validator, ValidatorFactory

from ckan.logic.schema import validator_args
from ckan.plugins.toolkit import get_validator


@validator_args
def dataset_citation_show_schema(
        not_missing: Validator,
        not_empty: Validator,
        ignore_missing: Validator,
        unicode_safe: Validator,
        package_id_exists: Validator,
        default: ValidatorFactory,
        one_of: ValidatorFactory) -> Schema:
    citation_style_loaded_validator = get_validator('citation_style_loaded')
    return cast(Schema, {
        'id': [not_missing, not_empty,
               unicode_safe, package_id_exists],
        'style': [ignore_missing, unicode_safe, citation_style_loaded_validator],
        'format': [default('plain'), unicode_safe,
                   one_of(['html', 'plain', 'rst'])]})


@validator_args
def resource_citation_show_schema(
        not_missing: Validator,
        not_empty: Validator,
        ignore_missing: Validator,
        unicode_safe: Validator,
        resource_id_exists: Validator,
        default: ValidatorFactory,
        one_of: ValidatorFactory) -> Schema:
    citation_style_loaded_validator = get_validator('citation_style_loaded')
    return cast(Schema, {
        'id': [not_missing, not_empty,
               unicode_safe, resource_id_exists],
        'style': [ignore_missing, unicode_safe, citation_style_loaded_validator],
        'format': [default('plain'), unicode_safe,
                   one_of(['html', 'plain', 'rst'])]})
