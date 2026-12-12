<script setup lang="ts">
import { ref } from 'vue'

const palette = [
  ['Коралловый', '#ff747f'],
  ['Голубой', '#84deff'],
  ['Сиреневый', '#b09aff'],
  ['Мятный', '#82e1b5']
]
const fps = ref(144)
const color = ref(palette[0][1])
</script>

<template>
  <div class="live" :style="{ '--accent': color }">
    <svg class="scene" viewBox="0 0 740 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#232342"/><stop offset="1" stop-color="#9d637f"/></linearGradient></defs>
    <path fill="url(#sky)" d="M0 0h740v130H0z"/>
    <path fill="#ffffff85" d="M0 6h2v2h-2zM193 26h2v2h-2zM386 46h2v2h-2zM579 7h2v2h-2zM36 27h2v2h-2zM229 47h2v2h-2zM422 8h2v2h-2zM615 28h2v2h-2zM72 48h2v2h-2zM265 9h2v2h-2zM458 29h2v2h-2zM651 49h2v2h-2zM108 10h2v2h-2zM301 30h2v2h-2zM494 50h2v2h-2zM687 11h2v2h-2zM144 31h2v2h-2zM337 51h2v2h-2zM530 12h2v2h-2zM723 32h2v2h-2zM180 52h2v2h-2zM373 13h2v2h-2zM566 33h2v2h-2zM23 53h2v2h-2zM216 14h2v2h-2zM409 34h2v2h-2zM602 54h2v2h-2zM59 15h2v2h-2zM252 35h2v2h-2zM445 55h2v2h-2zM638 16h2v2h-2zM95 36h2v2h-2zM288 56h2v2h-2zM481 17h2v2h-2zM674 37h2v2h-2zM131 57h2v2h-2zM324 18h2v2h-2zM517 38h2v2h-2zM710 58h2v2h-2z"/>
    <path fill="#ffe5ca" d="M568 18h28v28h-28z"/>
    <path fill="#e9b69f" d="M568 34h6v6h8v6h-14zM586 22h6v6h-6z"/>
    <path fill="#efa0b033" d="M0 49h130v7H0zM292 30h56v-6h51v6h36v7H292zM511 44h44v-4h39v4h61v7H511z"/>
    <path fill="#483650" d="M0 135V82h10V88h10V78h10V74h10V80h10V72h10V60h10V63h10V63h10V51h10V51h10V60h10V55h10V52h10V65h10V71h10V67h10V76h10V89h10V86h10V85h10V96h10V95h10V85h10V87h10V89h10V76h10V68h10V72h10V64h10V51h10V55h10V57h10V47h10V48h10V59h10V57h10V55h10V68h10V74h10V68h10V74h10V84h10V78h10V72h10V79h10V75h10V61h10V60h10V61h10V47h10V40h10V45h10V40h10V31h10V38h10V44h10V38h10V42h10V56h10V57h10V55h10V68h10V75h10V68h10V71h10V79h10V71h10V63h10V68h10V64h10V50h10V51h10V54h10V44h10V39h10V135z"/>
    <path fill="#302b46" d="M0 132V61h35v9h29v11h58v9h100V78h46v-9h44v-7h38v9h22v12h64v9h70v-8h44v-7h64v-8h44V57h47V44h48v88z"/>
    <path fill="#211f34" d="M-20 106h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM-7 104h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM6 101h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM19 113h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM32 110h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM45 105h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM58 115h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM71 109h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM84 102h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM97 110h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM110 103h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM123 94h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM136 101h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM149 93h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM162 85h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM175 92h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM188 86h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM201 95h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM214 90h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM227 85h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM240 96h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM253 94h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM266 90h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM279 103h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM292 101h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM305 98h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM318 110h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM331 107h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM344 103h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM357 113h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM370 108h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM383 102h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM396 109h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM409 101h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM422 109h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM435 101h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM448 92h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM461 99h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM474 92h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM487 84h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM500 93h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM513 88h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM526 83h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM539 94h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM552 91h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM565 88h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM578 100h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM591 98h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM604 96h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM617 108h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM630 105h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM643 116h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM656 112h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM669 106h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM682 115h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM695 108h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM708 100h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM721 107h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM734 100h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4zM747 91h4v7h4v6h4v8h4v35h-28v-35h4v-8h4v-6h4z"/>
    </svg>
    <div class="meter"><i></i>Destra&nbsp; {{ fps }} FPS</div>
    <div class="controls">
      <label for="fps">{{ fps }} FPS</label>
      <input id="fps" v-model.number="fps" type="range" min="30" max="240" aria-label="Частота кадров в примере">
      <div class="palette" role="group" aria-label="Цвет примера">
        <button v-for="[name, value] in palette" :key="value" :style="{ background: value }"
          :aria-label="name" :aria-pressed="color === value" @click="color = value"></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.live { position: relative; border-radius: 10px; overflow: hidden; background: var(--vp-c-bg-soft) }
.scene { width: 100%; height: 130px; display: block }
.meter {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  padding: 8px 14px;
  gap: 10px;
  color: var(--accent);
  background: #121216d2;
  font: 600 13px/18px var(--vp-font-family-base);
  border-radius: 9px;
}
.meter i { width: 9px; height: 9px; border-radius: 100%; background: currentColor }
@media (prefers-reduced-motion: no-preference) {
  .meter i { animation: pulse 2.094s ease-in-out infinite }
}
@keyframes pulse { 0%, 100% { transform: scale(.667) } 50% { transform: scale(1.333) } }
.controls, .palette { display: flex; align-items: center; gap: 12px }
.controls { padding: 12px 18px; font-size: 13px; font-weight: 600 }
label { min-width: 56px; font-variant-numeric: tabular-nums }
input { accent-color: var(--accent); min-width: 42px; flex: 1; max-width: 172px; cursor: pointer }
.palette { margin-left: auto }
.palette button { height: 18px; width: 18px; border-radius: 50% }
.palette button[aria-pressed="true"], button:focus-visible { outline: 2px solid var(--vp-c-text-1); outline-offset: 3px }
@media (max-width: 400px) {
  .controls { padding-inline: 12px; gap: 8px }
  .palette { gap: 9px }
}
</style>
