import { unref as _unref, createElementVNode as _createElementVNode, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createVNode as _createVNode, createElementBlock as _createElementBlock, toDisplayString as _toDisplayString, createTextVNode as _createTextVNode, resolveDynamicComponent as _resolveDynamicComponent, withCtx as _withCtx, renderList as _renderList, Fragment as _Fragment, normalizeClass as _normalizeClass } from "vue"

const _hoisted_1 = ["data-version", "aria-label"]
const _hoisted_2 = ["src"]
const _hoisted_3 = {
  key: 1,
  class: "loyalty-widget__expanded"
}
const _hoisted_4 = {
  key: 2,
  class: "loyalty-widget__profile",
  "data-name": "loyalty-profile"
}
const _hoisted_5 = { class: "loyalty-widget__player" }
const _hoisted_6 = { class: "loyalty-widget__name" }
const _hoisted_7 = { class: "loyalty-widget__title text-header-2xs" }
const _hoisted_8 = { class: "loyalty-widget__experience" }
const _hoisted_9 = { class: "loyalty-widget__caption text-label-xs" }
const _hoisted_10 = {
  key: 1,
  class: "loyalty-widget__reward"
}
const _hoisted_11 = { class: "loyalty-widget__reward-value text-header-3xs" }
const _hoisted_12 = ["aria-label"]
const _hoisted_13 = ["src"]
const _hoisted_14 = ["src"]
const _hoisted_15 = {
  class: "loyalty-widget__menu",
  "data-name": "loyalty-menu"
}
const _hoisted_16 = { class: "loyalty-widget__label text-label-sm" }
const _hoisted_17 = { class: "loyalty-widget__value text-header-sm" }
const _hoisted_18 = ["src"]
const _hoisted_19 = ["src"]
const _hoisted_20 = { class: "loyalty-widget__label text-label-sm" }
const _hoisted_21 = { class: "loyalty-widget__value text-header-sm" }
const _hoisted_22 = ["src", "alt"]
const _hoisted_23 = ["data-animation"]
const _hoisted_24 = {
  key: 0,
  class: "loyalty-widget__chest"
}
const _hoisted_25 = ["src"]
const _hoisted_26 = ["src"]
const _hoisted_27 = ["src"]
const _hoisted_28 = {
  class: "loyalty-widget__hint text-label-xs",
  "data-name": "loyalty-hint",
  "data-ds-new": "loyalty-hint",
  "data-ds-custom": "hint-transition"
}
const _hoisted_29 = ["src"]
const _hoisted_30 = ["aria-hidden"]

import { computed, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { OlProgressBar } from '@gamesite/game-core'
const chips = new URL("../assets/bonus-shop-chips.svg", import.meta.url).href;
const cart = new URL("../assets/cart-new-animated.svg", import.meta.url).href;
const chestFrames = new URL("../assets/chest-frames.webp", import.meta.url).href;
const chestGlow = new URL("../assets/chest-glow.svg", import.meta.url).href;
const freeSpinsCoin = new URL("../assets/free-spins-coin.svg", import.meta.url).href;
const wideLettering = new URL("../assets/free-spins-lettering-wide.svg", import.meta.url).href;
const freeSpinsLettering = new URL("../assets/free-spins-lettering.svg", import.meta.url).href;
const gifts = new URL("../assets/gifts-animated.svg", import.meta.url).href;
const hintIcon = new URL("../assets/hint-icon.svg", import.meta.url).href;
const missionProgress = new URL("../assets/mission-progress.svg", import.meta.url).href;
const olpCoin = new URL("../assets/olp-coin.svg", import.meta.url).href;
const questArtwork = new URL("../assets/quest-artwork-transparent.png", import.meta.url).href;
const topGlow = new URL("../assets/top-glow.svg", import.meta.url).href;
import LoyaltyAvatar from "./LoyaltyAvatar.vue.js?rev=games-levels";
import LoyaltyExpandedProfile from "./LoyaltyExpandedProfile.vue.js?rev=two-variants";
import LoyaltyProgram from "./LoyaltyProgram.vue.js?rev=vertical-games";
import LoyaltyRanking from "./LoyaltyRanking.vue.js?rev=level-ranking";
import LoyaltyVipBadge from "./LoyaltyVipBadge.vue.js?rev=vip-levels";

const hintIntervalMs = 5000

export default {
  __name: 'LoyaltyWidget',
  props: {
  version: { type: String, default: 'v1' },
  level: { type: Number, default: 1 },
  programVariant: { type: String, default: '1' },
  programSurface: { type: String, default: '' },
  shopAnimation: { type: String, default: 'cart' },
  programUrl: { type: String, default: '' },
  questsUrl: { type: String, default: '' },
  shopUrl: { type: String, default: '' },
},
  setup(__props) {

const props = __props

const { t } = useI18n()
const isFinalLevel = computed(() => props.level === 6)
const olpBalances = [238, 640, 1200, 2600, 5400, 10800]
const displayBalance = computed(() => {
  const balance = olpBalances[props.level - 1] ?? olpBalances[0]
  return balance > 1000 ? `${Number((balance / 1000).toFixed(1))}k` : String(balance)
})
const isExpanded = computed(() => props.version === 'v2' || props.version === 'v2.2')
const usesGlass = computed(() =>
  props.programSurface ? props.programSurface === 'glass' : props.version.endsWith('.2'),
)
const animationId = useId()
const animationRun = ref(0)
const shopAnimationAssets = new Map([
  ['cart', cart],
  ['chips', chips],
  ['gifts', gifts],
])

const shopAnimationSource = computed(() => {
  const asset = shopAnimationAssets.get(props.shopAnimation) ?? cart
  return `${asset}?play=${animationId}-${animationRun.value}`
})

async function startChestAnimation({ currentTarget: frames }) {
  const glow = frames.nextElementSibling
  await Promise.allSettled([frames.decode(), glow.decode()])
  // Give the first decoded frame a paint before starting the timeline.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      frames.dataset.ready = ''
    })
  })
}

watch(
  () => props.shopAnimation,
  () => {
    // A fresh image URL restarts the SVG timeline instead of reusing its final frame.
    animationRun.value += 1
  },
)

const hintKeys = ['tasks', 'ranking', 'level', 'holiday', 'seasonalMap']
const activeHintIndex = ref(0)
let hintTimer

onMounted(() => {
  hintTimer = window.setInterval(() => {
    activeHintIndex.value = (activeHintIndex.value + 1) % hintKeys.length
  }, hintIntervalMs)
})

onUnmounted(() => window.clearInterval(hintTimer))

return (_ctx, _cache) => {
  return (_openBlock(), _createElementBlock("section", {
    class: _normalizeClass(["loyalty-widget", { 'loyalty-widget_expanded': isExpanded.value }]),
    "data-version": props.version,
    "data-theme": "blue",
    "data-name": "loyalty-widget",
    "data-ds-custom": "loyalty-glow",
    "aria-label": _unref(t)('loyaltyWidget.title')
  }, [
    _createElementVNode("img", {
      class: "loyalty-widget__glow",
      src: _unref(topGlow),
      alt: ""
    }, null, 8 /* PROPS */, _hoisted_2),
    (!isExpanded.value)
      ? (_openBlock(), _createBlock(LoyaltyProgram, {
          key: 0,
          variant: props.programVariant,
          light: usesGlass.value,
          url: props.programUrl
        }, null, 8 /* PROPS */, ["variant", "light", "url"]))
      : _createCommentVNode("v-if", true),
    (isExpanded.value)
      ? (_openBlock(), _createElementBlock("div", _hoisted_3, [
          _cache[0] || (_cache[0] = _createElementVNode("span", {
            class: "loyalty-widget__profile-surface",
            "aria-hidden": "true"
          }, null, -1 /* CACHED */)),
          _createVNode(LoyaltyExpandedProfile, {
            glass: usesGlass.value,
            level: props.level,
            "program-url": props.programUrl
          }, null, 8 /* PROPS */, ["glass", "level", "program-url"])
        ]))
      : (_openBlock(), _createElementBlock("div", _hoisted_4, [
          _cache[1] || (_cache[1] = _createElementVNode("span", {
            class: "loyalty-widget__profile-surface",
            "aria-hidden": "true"
          }, null, -1 /* CACHED */)),
          _createVNode(LoyaltyAvatar, {
            class: "loyalty-widget__avatar",
            level: props.level
          }, null, 8 /* PROPS */, ["level"]),
          _createElementVNode("div", _hoisted_5, [
            _createElementVNode("div", _hoisted_6, [
              _createElementVNode("p", _hoisted_7, _toDisplayString(_unref(t)('loyaltyWidget.player')), 1 /* TEXT */),
              _createVNode(LoyaltyVipBadge, {
                level: props.level
              }, null, 8 /* PROPS */, ["level"])
            ]),
            _createElementVNode("div", _hoisted_8, [
              _createVNode(_unref(OlProgressBar), {
                size: "xs",
                value: isFinalLevel.value ? 100 : 50,
                "aria-hidden": "true"
              }, null, 8 /* PROPS */, ["value"]),
              _createElementVNode("div", _hoisted_9, [
                _createElementVNode("span", null, _toDisplayString(_unref(t)(isFinalLevel.value ? 'loyaltyWidget.completedExperience' : 'loyaltyWidget.experience')), 1 /* TEXT */),
                (isFinalLevel.value)
                  ? (_openBlock(), _createBlock(LoyaltyRanking, { key: 0 }))
                  : (_openBlock(), _createElementBlock("span", _hoisted_10, [
                      _createTextVNode(_toDisplayString(_unref(t)('loyaltyWidget.rewardLevel', { level: props.level + 1 })) + " ", 1 /* TEXT */),
                      _createElementVNode("span", _hoisted_11, _toDisplayString(_unref(t)('loyaltyWidget.reward')), 1 /* TEXT */),
                      _createElementVNode("span", {
                        class: "loyalty-widget__reward-coin",
                        role: "img",
                        "aria-label": _unref(t)('loyaltyWidget.rewardUnit')
                      }, [
                        _createElementVNode("img", {
                          src: _unref(freeSpinsCoin),
                          alt: ""
                        }, null, 8 /* PROPS */, _hoisted_13),
                        _createElementVNode("img", {
                          src: usesGlass.value ? _unref(wideLettering) : _unref(freeSpinsLettering),
                          alt: ""
                        }, null, 8 /* PROPS */, _hoisted_14)
                      ], 8 /* PROPS */, _hoisted_12)
                    ]))
              ])
            ])
          ])
        ])),
    _createElementVNode("div", _hoisted_15, [
      (_openBlock(), _createBlock(_resolveDynamicComponent(props.questsUrl ? 'a' : 'div'), {
        href: props.questsUrl || undefined,
        class: "loyalty-widget__tile",
        "data-name": "loyalty-quests",
        "data-ds-new": "loyalty-menu-tile"
      }, {
        default: _withCtx(() => [
          _createElementVNode("span", _hoisted_16, _toDisplayString(_unref(t)('loyaltyWidget.quests')), 1 /* TEXT */),
          _createElementVNode("span", _hoisted_17, [
            _createElementVNode("img", {
              src: _unref(missionProgress),
              alt: ""
            }, null, 8 /* PROPS */, _hoisted_18),
            _createTextVNode(" " + _toDisplayString(_unref(t)('loyaltyWidget.questProgress')), 1 /* TEXT */)
          ]),
          _createElementVNode("img", {
            class: "loyalty-widget__quest-artwork",
            src: _unref(questArtwork),
            alt: ""
          }, null, 8 /* PROPS */, _hoisted_19)
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["href"])),
      (_openBlock(), _createBlock(_resolveDynamicComponent(props.shopUrl ? 'a' : 'div'), {
        href: props.shopUrl || undefined,
        class: "loyalty-widget__tile",
        "data-name": "loyalty-shop",
        "data-ds-new": "loyalty-menu-tile"
      }, {
        default: _withCtx(() => [
          _createElementVNode("span", _hoisted_20, _toDisplayString(_unref(t)('loyaltyWidget.shop')), 1 /* TEXT */),
          _createElementVNode("span", _hoisted_21, [
            _createTextVNode(_toDisplayString(displayBalance.value) + " ", 1 /* TEXT */),
            _createElementVNode("img", {
              src: _unref(olpCoin),
              alt: _unref(t)('loyaltyWidget.balanceUnit')
            }, null, 8 /* PROPS */, _hoisted_22)
          ]),
          _createElementVNode("span", {
            class: "loyalty-widget__cart",
            "data-animation": props.shopAnimation,
            "data-name": "shop-animation",
            "data-ds-custom": "shop-animation",
            "aria-hidden": "true"
          }, [
            (props.shopAnimation === 'chest')
              ? (_openBlock(), _createElementBlock("span", _hoisted_24, [
                  _createElementVNode("img", {
                    class: "loyalty-widget__chest-frames",
                    src: _unref(chestFrames),
                    alt: "",
                    onLoad: startChestAnimation
                  }, null, 40 /* PROPS, NEED_HYDRATION */, _hoisted_25),
                  _createElementVNode("img", {
                    class: "loyalty-widget__chest-glow",
                    src: _unref(chestGlow),
                    alt: ""
                  }, null, 8 /* PROPS */, _hoisted_26)
                ]))
              : (_openBlock(), _createElementBlock("img", {
                  key: props.shopAnimation,
                  src: shopAnimationSource.value,
                  alt: ""
                }, null, 8 /* PROPS */, _hoisted_27))
          ], 8 /* PROPS */, _hoisted_23)
        ]),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["href"]))
    ]),
    _createElementVNode("p", _hoisted_28, [
      _createElementVNode("img", {
        class: "loyalty-widget__hint-icon",
        src: _unref(hintIcon),
        alt: ""
      }, null, 8 /* PROPS */, _hoisted_29),
      (_openBlock(), _createElementBlock(_Fragment, null, _renderList(hintKeys, (key, index) => {
        return _createElementVNode("span", {
          key: key,
          class: _normalizeClass(["loyalty-widget__hint-text", { 'loyalty-widget__hint-text_active': index === activeHintIndex.value }]),
          "aria-hidden": index !== activeHintIndex.value || undefined
        }, _toDisplayString(_unref(t)(`loyaltyWidget.hints.${key}`)), 11 /* TEXT, CLASS, PROPS */, _hoisted_30)
      }), 64 /* STABLE_FRAGMENT */))
    ])
  ], 10 /* CLASS, PROPS */, _hoisted_1))
}
}

}