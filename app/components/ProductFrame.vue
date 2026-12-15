<script setup lang="ts">
/**
 * Product photo with a CCTV-style hover effect: the image zooms slightly,
 * viewfinder corners (from the Focus N symbol) lock onto the product, a scan line sweeps across and a
 * model tag appears, echoing the detection boxes in the home page camera feed.
 */
import type { Product } from '~/data/products'

const props = withDefaults(defineProps<{ product: Product; alt?: string; eager?: boolean }>(), {
  alt: '',
  eager: false
})

const tag = computed(() => props.product.model.split(' ')[0])
</script>

<template>
  <div class="frame">
    <div class="frame__img">
      <ProductImage :product="product" :alt="alt" :eager="eager" />
    </div>
    <span class="frame__scan" aria-hidden="true" />
    <span class="frame__corners" aria-hidden="true">
      <i class="c c--tl" />
      <i class="c c--tr" />
      <i class="c c--bl" />
      <i class="c c--br" />
      <span class="frame__tag"><b class="frame__dot" />{{ tag }}</span>
    </span>
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.frame__img {
  width: 100%;
  height: 100%;
  /* The photo blends with this colour (see ProductImage). It is set here as well as on the panel
     because the hover zoom gives this layer its own stacking context. */
  background: var(--photo-bg, #fff);
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* viewfinder corners: start spread out and invisible, close in on hover */
.frame__corners {
  position: absolute;
  inset: 3%;
  opacity: 0;
  pointer-events: none;
  transition:
    inset 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.3s ease;
}

.c {
  position: absolute;
  width: clamp(16px, 9%, 30px);
  aspect-ratio: 1;
  border: 0 solid var(--slate);
}
.c--tl {
  top: 0;
  left: 0;
  border-top-width: 3px;
  border-left-width: 3px;
  border-top-left-radius: 10px;
}
.c--tr {
  top: 0;
  right: 0;
  border-top-width: 3px;
  border-right-width: 3px;
  border-top-right-radius: 10px;
}
.c--bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 3px;
  border-left-width: 3px;
  border-bottom-left-radius: 10px;
}
.c--br {
  bottom: 0;
  right: 0;
  border-bottom-width: 3px;
  border-right-width: 3px;
  border-bottom-right-radius: 10px;
}

/* model tag sitting on the top-left corner, like the hero's detection labels */
.frame__tag {
  position: absolute;
  top: 0;
  left: 0;
  transform: translateY(calc(-100% - 4px));
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  background: var(--night);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.01em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.frame__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rec);
}

/* scan line */
.frame__scan {
  position: absolute;
  left: 0;
  right: 0;
  top: -6%;
  height: 2px;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(90deg, transparent, var(--slate) 20%, var(--slate) 80%, transparent);
  box-shadow: 0 0 12px 2px rgba(90, 117, 144, 0.45);
}

@media (hover: hover) {
  .frame:hover .frame__img {
    transform: scale(1.06);
  }

  .frame:hover .frame__corners {
    inset: 12% 14%;
    opacity: 1;
  }

  .frame:hover .frame__scan {
    animation: frame-scan 2.2s ease-in-out 0.15s infinite;
  }

  .frame:hover .frame__dot {
    animation: frame-blink 1.1s steps(2, start) infinite;
  }
}

@keyframes frame-scan {
  0% {
    top: -6%;
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    top: 106%;
    opacity: 0;
  }
}

@keyframes frame-blink {
  to {
    visibility: hidden;
  }
}

/* visitors who prefer less motion get the corners and tag only */
@media (prefers-reduced-motion: reduce) {
  .frame__scan {
    display: none;
  }
  .frame:hover .frame__img {
    transform: none;
  }
}
</style>
