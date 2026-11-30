import { unref as _unref, createElementVNode as _createElementVNode, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode, toDisplayString as _toDisplayString, resolveDynamicComponent as _resolveDynamicComponent, normalizeClass as _normalizeClass, withCtx as _withCtx, createBlock as _createBlock } from "vue"

const _hoisted_1 = {
  key: 0,
  class: "loyalty-program__map",
  "aria-hidden": "true"
}
const _hoisted_2 = ["src"]
const _hoisted_3 = {
  key: 1,
  class: "loyalty-program__temple",
  "aria-hidden": "true"
}
const _hoisted_4 = ["src"]
const _hoisted_5 = ["src"]
const _hoisted_6 = { class: "loyalty-program__title text-header-2xs" }
const _hoisted_7 = ["src"]

import { useI18n } from 'vue-i18n'
const chevron = new URL("../assets/chevron-right.svg", import.meta.url).href;
const loyaltyIcon = new URL("../assets/loyalty-level.svg", import.meta.url).href;
const map1x = new URL("../assets/loyalty-program-map-1x.png", import.meta.url).href;
const map2x = new URL("../assets/loyalty-program-map-2x.png", import.meta.url).href;
const map3x = new URL("../assets/loyalty-program-map-3x.png", import.meta.url).href;
const map4x = new URL("../assets/loyalty-program-map-4x.png", import.meta.url).href;
const temple = new URL("../assets/temple.png", import.meta.url).href;


export default {
  __name: 'LoyaltyProgram',
  props: {
  variant: { type: String, default: '1' },
  light: { type: Boolean, default: false },
  url: { type: String, default: '' },
},
  setup(__props) {

const props = __props
const { t } = useI18n()
const mapSources = `${map1x} 1x, ${map2x} 2x, ${map3x} 3x, ${map4x} 4x`

return (_ctx, _cache) => {
  return (_openBlock(), _createBlock(_resolveDynamicComponent(props.url ? 'a' : 'div'), {
    href: props.url || undefined,
    class: _normalizeClass(["loyalty-program", { 'loyalty-program_light': props.light }]),
    "data-program-variant": props.variant === '2' ? '2' : '1',
    "data-name": "loyalty-program",
    "data-ds-new": "loyalty-program-link",
    "data-ds-custom": "loyalty-program-art"
  }, {
    default: _withCtx(() => [
      (props.variant === '2')
        ? (_openBlock(), _createElementBlock("span", _hoisted_1, [
            _createElementVNode("img", {
              src: _unref(map1x),
              srcset: mapSources,
              alt: ""
            }, null, 8 /* PROPS */, _hoisted_2)
          ]))
        : (_openBlock(), _createElementBlock("span", _hoisted_3, [
            _createElementVNode("img", {
              src: _unref(temple),
              alt: ""
            }, null, 8 /* PROPS */, _hoisted_4)
          ])),
      _createElementVNode("img", {
        class: "loyalty-program__icon",
        src: _unref(loyaltyIcon),
        alt: ""
      }, null, 8 /* PROPS */, _hoisted_5),
      _createElementVNode("h2", _hoisted_6, _toDisplayString(_unref(t)('loyaltyWidget.title')), 1 /* TEXT */),
      _createElementVNode("img", {
        class: "loyalty-program__icon",
        src: _unref(chevron),
        alt: ""
      }, null, 8 /* PROPS */, _hoisted_7)
    ]),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["href", "class", "data-program-variant"]))
}
}

}