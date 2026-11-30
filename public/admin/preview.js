/* ------------------------------------------------------------
   Vistas previas del panel (sin build: JS plano con h/createClass
   que expone Decap). Maquetas de las grillas de fotos con las
   proporciones reales del sitio en computadora (pantalla de 1440px):
   - Nuestro espacio (space.css): 2x2, 1280x760 en total, celdas apaisadas.
   - Qué somos (que-somos.css): 2x2 de cuadrados.
   Cada foto lleva su número: el mismo orden que en el formulario.
------------------------------------------------------------ */
(function () {
  var CMS = window.CMS;
  var h = window.h;
  var createClass = window.createClass;

  CMS.registerPreviewStyle(
    [
      'body{margin:0;padding:24px;font-family:system-ui,sans-serif;background:#F7F4EE;color:#2b2622}',
      '.pv-titulo{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a6f66;margin:0 0 4px}',
      '.pv-ayuda{font-size:14px;color:#7a6f66;margin:0 0 16px;line-height:1.5}',
      '.pv-grid{display:grid;grid-template-columns:1fr 1fr;gap:1%}',
      /* Nuestro espacio: grilla 1280x760 → celdas apaisadas */
      '.pv-grid--espacio{aspect-ratio:1280/760;grid-template-rows:1fr 1fr}',
      /* Qué somos: cuadrados */
      '.pv-grid--que-somos{max-width:520px}',
      '.pv-grid--que-somos .pv-foto{aspect-ratio:1/1}',
      '.pv-foto{position:relative;overflow:hidden;border-radius:8px;background:#e4ddd3;min-height:0}',
      '.pv-foto img{width:100%;height:100%;object-fit:cover;display:block}',
      '.pv-num{position:absolute;top:8px;left:8px;width:32px;height:32px;border-radius:50%;',
      'background:#2b2622;color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;',
      'box-shadow:0 0 0 2px #fff}',
      '.pv-alt{position:absolute;left:0;right:0;bottom:0;padding:6px 8px;font-size:12px;line-height:1.3;',
      'color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.65))}',
      '.pv-vacia{display:flex;align-items:center;justify-content:center;height:100%;font-size:13px;color:#7a6f66}',
      '.pv-nota{font-size:13px;color:#7a6f66;margin:12px 0 0;line-height:1.5}'
    ].join(''),
    { raw: true }
  );

  function foto(props, item, i) {
    var src = item.get('src');
    var alt = item.get('alt') || '';
    var asset = src ? props.getAsset(src) : null;
    var url = asset ? asset.toString() : '';
    return h('div', { className: 'pv-foto', key: i },
      url
        ? h('img', { src: url, alt: alt })
        : h('div', { className: 'pv-vacia' }, 'Sin foto'),
      h('span', { className: 'pv-num' }, String(i + 1)),
      alt ? h('span', { className: 'pv-alt' }, alt) : null
    );
  }

  function grilla(tipo, titulo, ayuda, nota) {
    return createClass({
      render: function () {
        var props = this.props;
        var imagenes = props.entry.getIn(['data', 'imagenes']);
        var items = imagenes ? imagenes.toArray() : [];
        return h('div', {},
          h('p', { className: 'pv-titulo' }, titulo),
          h('p', { className: 'pv-ayuda' }, ayuda),
          h('div', { className: 'pv-grid pv-grid--' + tipo },
            items.map(function (item, i) { return foto(props, item, i); })
          ),
          h('p', { className: 'pv-nota' }, nota)
        );
      }
    });
  }

  var AYUDA = 'Así se ubican las fotos en la página (vista de computadora). ' +
    'El número coincide con el orden de las fotos en el formulario de la izquierda.';

  CMS.registerPreviewTemplate('espacio', grilla(
    'espacio',
    'Nuestro espacio · fotos',
    AYUDA,
    'Las fotos se recortan para llenar cada recuadro: dejá lo importante en el centro. ' +
    'En el celular se ven como cuatro cuadrados, en el mismo orden.'
  ));

  CMS.registerPreviewTemplate('que-somos', grilla(
    'que-somos',
    'Qué somos · fotos',
    AYUDA,
    'En el celular se ven una debajo de la otra, en el mismo orden (1, 2, 3, 4).'
  ));
})();
