import { unref as _unref, createElementVNode as _createElementVNode, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, withCtx as _withCtx, createVNode as _createVNode } from "vue"

const _hoisted_1 = ["aria-labelledby"]
const _hoisted_2 = ["id"]
const _hoisted_3 = { class: "profile-games__icon" }
const _hoisted_4 = ["src"]
const _hoisted_5 = { class: "profile-games__list" }
const _hoisted_6 = { class: "profile-games__cover" }
const _hoisted_7 = ["src"]
const _hoisted_8 = { class: "profile-games__caption" }
const _hoisted_9 = ["title"]
const _hoisted_10 = ["src"]

import { ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { OlButton } from '@gamesite/game-core'
const gates = new URL("../assets/game-gates.png", import.meta.url).href;
const coinPrincess = new URL("../assets/game-coin-princess.png", import.meta.url).href;
const royalFruits = new URL("../assets/game-royal-fruits.png", import.meta.url).href;
const megaBooming = new URL("../assets/game-mega-booming.png", import.meta.url).href;
const hellHot = new URL("../assets/game-hell-hot.png", import.meta.url).href;
const voltageBlitz = new URL("../assets/game-voltage-blitz.png", import.meta.url).href;
const recommended = new URL("../assets/games-recommended.svg", import.meta.url).href;
const favorite = new URL("../assets/games-favorite.svg", import.meta.url).href;


export default {
  __name: 'ProfileGames',
  setup(__props) {

const { t } = useI18n()
const headingId = useId()
const favorites = ref(new Set())
const recommendations = [
  { id: 'gates', title: 'Gates of Olympus 1000', cover: gates },
  { id: 'coin-princess', title: 'Coin Princess x1000', cover: coinPrincess },
  { id: 'mega-booming', title: 'Mega Booming Fruits', cover: megaBooming },
  { id: 'royal-fruits', title: "Royal Fruits 5: Hold 'n' Link", cover: royalFruits },
  { id: 'hell-hot', title: 'Hell Hot 100', cover: hellHot },
  { id: 'voltage-blitz', title: 'Voltage Blitz Rapid', cover: voltageBlitz },
]

const games = Array.from({ length: 4 }, () => recommendations).flat()

function toggleFavorite(game) {
  if (favorites.value.has(game)) favorites.value.delete(game)
  else favorites.value.add(game)
}

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("section", {
    class: "profile-games",
    "aria-labelledby": _unref(headingId),
    "data-ds-new": "profile-games"
  }, [
    _createElementVNode("h2", {
      id: _unref(headingId),
      class: "profile-games__heading text-header-md"
    }, [
      _createElementVNode("span", _hoisted_3, [
        _createElementVNode("img", {
          src: _unref(recommended),
          alt: ""
        }, null, 8 /* PROPS */, _hoisted_4)
      ]),
      _createTextVNode(" " + _toDisplayString(_unref(t)('profilePage.games.heading')), 1 /* TEXT */)
    ], 8 /* PROPS */, _hoisted_2),
    _createElementVNode("ul", _hoisted_5, [
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_unref(games), (game, index) => {
        return (_openBlock(), _createElementBlock("li", {
          key: game.id + '-' + index,
          class: "profile-games__card",
          "data-ds-new": "profile-game-card"
        }, [
          _createElementVNode("div", _hoisted_6, [
            _createElementVNode("img", {
              src: game.cover,
              alt: "",
              loading: "lazy"
            }, null, 8 /* PROPS */, _hoisted_7)
          ]),
          _createElementVNode("div", _hoisted_8, [
            _createElementVNode("span", {
              class: "profile-games__name text-body-sm",
              title: game.title
            }, _toDisplayString(game.title), 9 /* TEXT, PROPS */, _hoisted_9),
            _createVNode(_unref(OlButton), {
              size: "xs",
              variant: favorites.value.has(game.title) ? 'secondary' : 'tertiary',
              "icon-only": "",
              "aria-label": _unref(t)('profilePage.games.favorite', { game: game.title }),
              "aria-pressed": favorites.value.has(game.title),
              onClick: $event => (toggleFavorite(game.title))
            }, {
              leftIcon: _withCtx(() => [
                _createElementVNode("img", {
                  src: _unref(favorite),
                  alt: ""
                }, null, 8 /* PROPS */, _hoisted_10)
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["variant", "aria-label", "aria-pressed", "onClick"])
          ])
        ]))
      }), 128 /* KEYED_FRAGMENT */))
    ])
  ], 8 /* PROPS */, _hoisted_1))
}
}

}