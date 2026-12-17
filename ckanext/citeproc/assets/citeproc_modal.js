this.ckan.module('citeproc-modal', function($){
  return {
    /* options object can be extended using data-module-* attributes */
    options : {
      ajax_uri: null,
    },
    initialize: function (){
      const _ = this._;

      function build_cite_section(index, citation){
        const id = 'collapse-citeproc-' + index;
        const title = typeof citation.label != 'undefined' ? citation.label : citation.type;
        const button = $('<button>', {
            'type': 'button',
            'data-bs-toggle': 'collapse',
            'data-bs-target': '#' + id,
            'aria-expanded': 'false',
            'aria-controls': id,
            'class': 'accordion-button collapsed'
        }).text(title);
        if( typeof citation.label == 'undefined' && citation.type_acronym ){
          button.append('&nbsp;', $('<strong>').text('(' + citation.type_acronym + ')'));
        }
        const heading = $('<h2>', {'class': 'accordion-heading'}).append(button);
        const body = $('<div>', {'class': 'accordion-body'}).append($('<div>', {'class': 'citeproc-citation-wrapper'})
                                                            .append($('<pre>', {'class': 'citeproc-citation-content'}).html(citation.citation)));

        if( navigator.clipboard ){
          body.find('.citeproc-citation-wrapper')
              .append($('<button>', {
                'class': 'btn btn-secondary citeproc-copy-bttn float-right float-end',
                'title': _('Copy to clipboard'),
                'aria-label': _('Copy to clipboard'),
              }).append($('<i>', {'class': 'far fa-copy', 'aria-hidden': 'true'})));
        }
        const collapse = $('<div>', {
          'class': 'accordion-collapse collapse',
          'id': id,
          'aria-labelledby': id,
          'data-bs-parent': '#citeproc-accordion'
        }).append(body);
        return $('<div>', {'class': 'accordion-item'}).append(heading, collapse);
      }

      function build_content(data, error){
        const citeModal = $('#citeproc-modal');
        const contentArea = citeModal.find('#citeproc-modal-inner');
        if( error ){
          contentArea.empty().append($('<p>').append($('<em>').text(error)));
          return
        }
        const accordion = $('<div>', {'class': 'accordion', 'id': 'citeproc-accordion'});
        for( let i = 0; i < data.length; i++ ){
          accordion.append(build_cite_section(i, data[i]));
        }
        contentArea.empty().append(accordion);
        if( navigator.clipboard ){
          accordion.find('.accordion-item').each(function(_index, _section){
            const citationEl = _section.find('pre');
            const button = _section.find('.accordion-body button');
            const citationHTML = new Blob([citationEl.html()], {type: 'text/html'});
            const citationPlainText = new Blob([citationEl.text()], {type: 'text/plain'});
            const clipData = [new ClipboardItem({
              ['text/plain']: citationPlainText,
              ['text/html']: citationHTML
            })];
            button.off('click.Copy').on('click.Copy', function(_event){
              navigator.clipboard.write(clipData).then(function(){
                button.removeClass('btn-secondary').addClass('btn-success');
                setTimeout(function(){
                  button.removeClass('btn-success').addClass('btn-secondary');
                }, 3600);
              });
            });
          });
        }
      }

      $.ajax({
        'url': this.options.ajax_uri,
        'type': 'GET',
        'complete': function(_data){
          if( _data.responseJSON ){  // we have response JSON
            if( _data.responseJSON.success ){  // successful format guess
              build_content(_data.responseJSON.result, null);
            }else{  // validation error
              build_content(null, _('Failed to get citations'));
            }
          }else{  // fully flopped ajax request
            build_content(null, _('Failed to get citations'));
          }
        }
      });
    }
  };
});
