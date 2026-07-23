<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import Banner from "../../../components/Banner.vue";
import NotchSection from "../../../components/NotchSection.vue";
import * as topojson from "topojson-client";
import { geoMercator, geoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom, zoomIdentity } from "d3-zoom";
import worldAtlasData from "world-atlas/countries-110m.json";
import vietnamProvincesData from "../../../assets/vietnam-provinces.json";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// --- Data Types ---
type Award = {
  id: string;
  title: string;
  competition: string;
  year: string;
  scope: string;
  scopeIcon: string;
  highlight: string;
  countries: string[]; // ISO numeric IDs
};

// --- Awards Data ---
const awards: Award[] = [
  {
    id: "icpc-regional",
    title: "Third Prize — Regional Medalist",
    competition: "ICPC Asia Pacific Regional",
    year: "2023",
    scope: "International",
    scopeIcon: "🌏",
    highlight: "Competed against top teams from 12 nations across Southeast Asia & APAC",
    countries: ["704", "702", "764", "360", "608", "458", "418", "116", "104", "410", "392", "158"],
  },
  {
    id: "icpc-national",
    title: "First Prize — National Champion",
    competition: "ICPC Vietnam National",
    year: "2021",
    scope: "National",
    scopeIcon: "🏆",
    highlight: "Ranked #1 among all university teams nationwide",
    countries: ["704"],
  },
  {
    id: "voi-2021",
    title: "Third Prize — National Olympiad",
    competition: "Vietnam Olympiad in Informatics",
    year: "2019 – 2021",
    scope: "National",
    scopeIcon: "🎖️",
    highlight: "3 consecutive years at the premier high school informatics competition",
    countries: ["704"],
  },
  {
    id: "central-coast",
    title: "Gold Medal",
    competition: "Central Coast Informatics Olympiad",
    year: "Olympiad",
    scope: "Regional",
    scopeIcon: "🥇",
    highlight: "Top scorer among Central & Northern coastal provinces",
    countries: ["704"],
  },
  {
    id: "hust-olympiad",
    title: "Top 5 Overall",
    competition: "HUST Programming Olympiad",
    year: "2023",
    scope: "University",
    scopeIcon: "⭐",
    highlight: "Competed against 30+ top teams nationwide at HUST",
    countries: ["704"],
  },
];

// --- Map Setup ---
const SVG_WIDTH = 1200;
const SVG_HEIGHT = 800;
const projection = geoMercator()
  .center([112, 16])
  .scale(500)
  .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2]);
const pathGenerator = geoPath().projection(projection);

type CountryPath = {
  id: string;
  d: string;
  name?: string;
  isProvince?: boolean;
};

const countryPaths = ref<CountryPath[]>([]);
const vietnamPaths = ref<CountryPath[]>([]);
const activeAwardId = ref<string>("icpc-regional");
const sectionRef = ref<HTMLElement | null>(null);
const timelineRef = ref<HTMLElement | null>(null);
const svgRef = ref<SVGElement | null>(null);
const mapGroupRef = ref<SVGGElement | null>(null);
let scrollTriggers: ScrollTrigger[] = [];

const activeAward = computed(() => {
  return awards.find((a) => a.id === activeAwardId.value) || (awards[0] as Award);
});

const isCountryHighlighted = (countryId: string): boolean => {
  return activeAward.value.countries.includes(countryId);
};

const getScopeColor = (scope: string): string => {
  switch (scope) {
    case "International":
      return "var(--award-color-international)";
    case "National":
      return "var(--award-color-national)";
    case "Regional":
      return "var(--award-color-regional)";
    case "University":
      return "var(--award-color-university)";
    default:
      return "var(--color-dark-blue-600)";
  }
};

const isProvinceHighlighted = (name?: string): boolean => {
  if (activeAwardId.value !== "central-coast" || !name) return false;
  const centralCoastProvinces = ["Thanh Hóa", "Nghệ An", "Hà Tĩnh", "Quảng Bình", "Quảng Trị", "Thừa Thiên - Huế", "Thừa Thiên Huế"];
  return centralCoastProvinces.includes(name);
};

import { watch, nextTick } from "vue";

onMounted(() => {
  // Generate map paths
  try {
    const geojson = topojson.feature(worldAtlasData as any, worldAtlasData.objects.countries as any) as any;
    countryPaths.value = geojson.features
      .map((feature: any) => {
        const d = pathGenerator(feature);
        if (!d) return null;
        const id = String(feature.id);
        return { id, d };
      })
      .filter(Boolean) as CountryPath[];

    // Generate Vietnam province paths
    if (vietnamProvincesData && (vietnamProvincesData as any).features) {
      vietnamPaths.value = (vietnamProvincesData as any).features
        .map((feature: any) => {
          const d = pathGenerator(feature);
          if (!d) return null;
          const id = String(feature.properties?.id_1 || feature.properties?.cartodb_id);
          return { 
            id, 
            d, 
            name: feature.properties?.name || "", 
            isProvince: true 
          };
        })
        .filter(Boolean) as CountryPath[];
    }
  } catch (err) {
    console.error("Error generating map:", err);
  }

  // Setup D3 Zoom behavior
  if (svgRef.value && mapGroupRef.value) {
    const svg = select(svgRef.value as SVGSVGElement);
    const zoomBehavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        select(mapGroupRef.value as SVGGElement).attr("transform", event.transform);
      });
    svg.call(zoomBehavior);
    // Disable manual zooming if you only want programmatic zooming
    svg.on(".zoom", null);
  }

  // Trigger initial zoom
  nextTick(() => {
    zoomToAward(activeAwardId.value);
  });

  // Animate timeline items on scroll
  if (timelineRef.value) {
    const items = timelineRef.value.querySelectorAll(".award-item");
    items.forEach((item, i) => {
      const st = ScrollTrigger.create({
        trigger: item,
        start: "top 85%",
        onEnter: () => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, delay: i * 0.05, ease: "power2.out" },
          );
        },
        once: true,
      });
      scrollTriggers.push(st);
    });
  }
});

// Zoom logic
const zoomToAward = (awardId: string) => {
  if (!svgRef.value || !mapGroupRef.value) return;
  const svg = select(svgRef.value as SVGSVGElement);
  const zoomBehavior = zoom<SVGSVGElement, unknown>();

  let targetX = SVG_WIDTH / 2;
  let targetY = SVG_HEIGHT / 2;
  let targetScale = 1;

  if (awardId === "icpc-regional") {
    targetScale = 1; // Default viewport shows SEA & APAC
  } else if (awardId === "icpc-national" || awardId === "voi-2021") {
    // Zoom to Vietnam bounds
    // Rough coordinates for Vietnam centroid
    const centroid = projection([108.2, 16.1]) || [0, 0];
    targetScale = 3;
    targetX = centroid[0];
    targetY = centroid[1];
  } else if (awardId === "central-coast") {
    // Zoom to North Central Coast (Thanh Hoa, Nghe An, Ha Tinh, Quang Binh, Quang Tri, Thua Thien Hue)
    const centroid = projection([106.1, 17.5]) || [0, 0];
    targetScale = 5.5;
    targetX = centroid[0];
    targetY = centroid[1];
  } else if (awardId === "hust-olympiad") {
    // Zoom very close to Hanoi
    const centroid = projection([105.8342, 21.0278]) || [0, 0];
    targetScale = 8;
    targetX = centroid[0];
    targetY = centroid[1];
  }

  // Calculate transform to center the target coordinates
  const transform = zoomIdentity
    .translate(SVG_WIDTH / 2, SVG_HEIGHT / 2)
    .scale(targetScale)
    .translate(-targetX, -targetY);

  (svg as any).transition()
    .duration(1200)
    .call(
      zoomBehavior.transform as any, 
      transform
    );
};

watch(activeAwardId, (newId) => {
  zoomToAward(newId);
});

onUnmounted(() => {
  scrollTriggers.forEach((st) => st.kill());
  scrollTriggers = [];
});
</script>

<template>
  <section class="awards" id="awards" ref="sectionRef">
    <NotchSection class="awards-notch-start" />
    <NotchSection class="awards-notch-end" />

    <div class="grid">
      <div class="awards-header">
        <Banner class="awards-header-banner" copy="HONORS & ACHIEVEMENTS" size="sm" animated />
        <h2 class="awards-header-title">Awards</h2>
      </div>
    </div>

    <!-- Main Content: Timeline + Map -->
    <div class="grid">
      <div class="awards-body">
        <!-- Timeline -->
        <div class="awards-timeline" ref="timelineRef">
          <div class="timeline-line" aria-hidden="true"></div>

          <button
            v-for="(award, index) in awards"
            :key="award.id"
            class="award-item"
            :class="{ 'is-active': activeAwardId === award.id }"
            @mouseenter="activeAwardId = award.id"
            @click="activeAwardId = award.id"
            @focus="activeAwardId = award.id"
          >
            <!-- Timeline dot -->
            <div class="award-dot" :style="{ '--dot-color': getScopeColor(award.scope) }">
              <span class="award-dot-inner"></span>
            </div>

            <!-- Content -->
            <div class="award-content">
              <div class="award-top">
                <span class="award-scope" :style="{ '--scope-bg': getScopeColor(award.scope) }">
                  {{ award.scopeIcon }} {{ award.scope }}
                </span>
                <span class="award-year">{{ award.year }}</span>
              </div>

              <h3 class="award-title">{{ award.title }}</h3>
              <p class="award-competition">{{ award.competition }}</p>
              <p class="award-highlight">{{ award.highlight }}</p>
            </div>

            <!-- Rank indicator -->
            <div class="award-rank" aria-hidden="true">
              {{ String(index + 1).padStart(2, "0") }}
            </div>
          </button>
        </div>

        <!-- Map Panel -->
        <div class="awards-map-panel has-active">
          <div class="map-container">
            <svg class="map-svg" viewBox="0 0 1200 800" ref="svgRef" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="awards-map-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="var(--color-dark-blue-600)" stop-opacity="0.4" />
                  <stop offset="100%" stop-color="var(--color-dark-blue-600)" stop-opacity="0" />
                </radialGradient>
              </defs>

              <!-- Ocean background (acts as a panning backdrop) -->
              <rect width="100%" height="100%" fill="var(--map-ocean)" />

              <!-- Zoomable map group -->
              <g ref="mapGroupRef">
                <!-- Grid lines -->
                <g stroke="var(--map-grid)" stroke-width="0.5" stroke-dasharray="4 4">
                  <line x1="-1200" y1="200" x2="2400" y2="200" />
                  <line x1="-1200" y1="400" x2="2400" y2="400" />
                  <line x1="-1200" y1="600" x2="2400" y2="600" />
                  <line x1="300" y1="-800" x2="300" y2="1600" />
                  <line x1="600" y1="-800" x2="600" y2="1600" />
                  <line x1="900" y1="-800" x2="900" y2="1600" />
                </g>

                <!-- Glow when active (ICPC Regional) -->
                <circle
                  v-if="activeAwardId === 'icpc-regional'"
                  cx="520"
                  cy="400"
                  r="300"
                  fill="url(#awards-map-glow)"
                  class="map-pulse"
                />

                <!-- World Country paths -->
                <path
                  v-for="cp in countryPaths"
                  :key="cp.id"
                  :d="cp.d"
                  class="map-country"
                  :class="{
                    'is-highlighted': isCountryHighlighted(cp.id) && activeAwardId === 'icpc-regional',
                    'is-dimmed': !isCountryHighlighted(cp.id) || activeAwardId !== 'icpc-regional',
                  }"
                />

                <!-- Vietnam Province paths (Only show when zoomed into Vietnam / National level) -->
                <path
                  v-for="vp in vietnamPaths"
                  :key="'vn-' + vp.id"
                  :d="vp.d"
                  class="map-country map-province"
                  :class="{
                    'is-highlighted': isProvinceHighlighted(vp.name) || activeAwardId === 'icpc-national',
                    'is-dimmed': !isProvinceHighlighted(vp.name) && activeAwardId !== 'icpc-national' && activeAwardId !== 'hust-olympiad',
                    'is-hidden': activeAwardId === 'icpc-regional'
                  }"
                >
                  <title>{{ vp.name }}</title>
                </path>
                
                <!-- HUST Marker -->
                <g v-if="activeAwardId === 'hust-olympiad'" class="hust-marker">
                  <circle cx="560.5" cy="333.5" r="3" fill="var(--color-dark-blue-400)" />
                  <circle cx="560.5" cy="333.5" r="10" fill="none" stroke="var(--color-dark-blue-400)" stroke-width="1" class="pulse-marker" />
                </g>
              </g>
            </svg>

            <!-- Map overlay info -->
            <div class="map-info">
              <span class="map-info-label">Competition scope</span>
              <span class="map-info-value">
                {{ activeAward.scope === "International" ? "12 countries across SEA & APAC" : activeAward.scope === "National" ? "Nationwide — Vietnam" : activeAward.scope === "Regional" ? "Central & Northern Coast" : "Hanoi University of Science & Technology" }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.awards {
  --award-color-international: #c0850c;
  --award-color-national: var(--color-dark-blue-600);
  --award-color-regional: #5a7a3a;
  --award-color-university: #6a5a8e;
  --map-ocean: #e8e0d4;
  --map-land: #d8cfc2;
  --map-land-highlighted: var(--color-dark-blue-500);
  --map-grid: rgba(0, 0, 0, 0.06);

  width: 100%;
  position: relative;
  background-color: var(--color-beige-400);
  padding: 96px var(--space-outer);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xl);

  @include mixins.mq("md") {
    padding-top: 120px;
    padding-bottom: 120px;
    gap: var(--space-xxl);
  }

  @include mixins.mq("lg") {
    gap: var(--space-xxxl);
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }
  }

  &-header {
    position: relative;
    grid-column: 1 / 13;
    padding-top: var(--space-md);

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }

    &-title {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);
      color: var(--color-text-400);

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }
}

// --- Body Grid (Timeline + Map) ---
.awards-body {
  grid-column: 1 / 13;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-xl);

  @include mixins.mq("lg") {
    grid-template-columns: 350px 1fr;
    gap: var(--space-xxl);
    align-items: start;
  }
}

// --- Timeline ---
.awards-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.timeline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 15px;
  width: 2px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    var(--color-beige-700) 8%,
    var(--color-beige-700) 92%,
    transparent 100%
  );

  @include mixins.mq("md") {
    left: 17px;
  }
}

.award-item {
  // Reset button styles
  appearance: none;
  border: none;
  background: none;
  font-family: inherit;
  text-align: left;
  color: inherit;
  width: 100%;

  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr auto;
  gap: var(--space-sm);
  padding: var(--space-lg) 0;
  cursor: pointer;
  opacity: 0; // Will be animated in
  transition: opacity 0.2s ease;

  @include mixins.mq("md") {
    grid-template-columns: 36px 1fr auto;
    gap: var(--space-md);
    padding: var(--space-xl) 0;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 32px;
    right: 0;
    height: 1px;
    background: var(--color-beige-700);

    @include mixins.mq("md") {
      left: 36px;
    }
  }

  &:last-child::after {
    display: none;
  }

  &.is-active {
    .award-content {
      transform: translateX(4px);
    }

    .award-dot-inner {
      transform: scale(1.4);
      box-shadow: 0 0 0 6px rgba(0, 0, 0, 0.06);
    }

    .award-title {
      color: var(--color-dark-blue-500);
    }

    .award-rank {
      opacity: 0.25;
    }
  }
}

// --- Dot ---
.award-dot {
  position: relative;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;

  @include mixins.mq("md") {
    width: 36px;
    height: 36px;
  }

  &-inner {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--dot-color);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
    box-shadow: 0 0 0 4px var(--color-beige-400);

    @include mixins.mq("md") {
      width: 14px;
      height: 14px;
    }
  }
}

// --- Content ---
.award-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-xxs);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 0;
}

.award-top {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

.award-scope {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-size-xxs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 3px 10px;
  border-radius: 100px;
  color: var(--color-white-400);
  background: var(--scope-bg);

  @include mixins.mq("md") {
    font-size: var(--font-size-xs);
    padding: 4px 12px;
  }
}

.award-year {
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--color-text-300);
  font-family: "ProFontWindows";
  letter-spacing: 0.04em;
}

.award-title {
  font-size: var(--font-size-lg);
  font-weight: 800;
  color: var(--color-text-400);
  line-height: 1.3;
  transition: color 0.3s ease;

  @include mixins.mq("md") {
    font-size: var(--font-size-xl);
  }
}

.award-competition {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-dark-blue-600);
  letter-spacing: 0.01em;

  @include mixins.mq("md") {
    font-size: var(--font-size-md);
  }
}

.award-highlight {
  font-size: var(--font-size-sm);
  color: var(--color-text-300);
  line-height: 1.5;
  margin-top: 2px;
}

// --- Rank ---
.award-rank {
  font-family: "ProFontWindows";
  font-size: var(--font-size-title-md);
  font-weight: 900;
  color: var(--color-beige-700);
  line-height: 1;
  opacity: 0.5;
  transition: opacity 0.3s ease;
  user-select: none;
  display: none;

  @include mixins.mq("md") {
    display: block;
    font-size: var(--font-size-title-lg);
  }
}

// --- Map Panel ---
.awards-map-panel {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: var(--stroke-sm) solid var(--color-beige-700);
  background: var(--map-ocean);
  transition: box-shadow 0.4s ease, border-color 0.4s ease;

  @include mixins.mq("lg") {
    position: sticky;
    top: calc(var(--height-header) + var(--space-lg));
  }

  &.has-active {
    border-color: var(--color-dark-blue-500);
    box-shadow:
      0 8px 32px rgba(5, 46, 135, 0.08),
      0 2px 8px rgba(5, 46, 135, 0.04);
  }
}

.map-container {
  position: relative;
}

.map-svg {
  width: 100%;
  height: auto;
  display: block;
}

.map-country {
  fill: var(--map-land);
  stroke: var(--color-beige-500);
  stroke-width: 0.6px;
  transition: fill 0.4s ease, stroke 0.4s ease, opacity 0.4s ease;

  &.is-highlighted {
    fill: var(--map-land-highlighted);
    stroke: var(--color-dark-blue-400);
    stroke-width: 1.2px;
  }

  &.is-dimmed {
    opacity: 0.35;
  }
  
  &.is-hidden {
    opacity: 0;
    pointer-events: none;
  }
}

.map-province {
  stroke: var(--color-beige-300);
  stroke-width: 0.3px;
  
  &.is-highlighted {
    fill: var(--map-land-highlighted);
    stroke: var(--color-white-400);
    stroke-width: 0.8px;
  }
}

.hust-marker {
  animation: marker-drop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}

@keyframes marker-drop {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.pulse-marker {
  animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.3);
    opacity: 1;
    stroke-width: 2px;
  }
  100% {
    transform: scale(2);
    opacity: 0;
    stroke-width: 0.5px;
  }
}

.map-pulse {
  animation: awards-pulse 3s ease-in-out infinite;
}

@keyframes awards-pulse {
  0%,
  100% {
    opacity: 0.15;
    r: 180;
  }
  50% {
    opacity: 0.35;
    r: 210;
  }
}

.map-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-sm) var(--space-md);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.5) 0%, transparent 100%);
  display: flex;
  flex-direction: column;
  gap: 2px;

  &-label {
    font-size: var(--font-size-xxs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: rgba(255, 255, 255, 0.7);
  }

  &-value {
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--color-white-400);
  }
}
</style>
