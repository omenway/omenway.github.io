<script setup lang="ts">
import { projects } from "~/data/projects";
import { site } from "~/data/site";

useSeo({
  title: `Player-Cam Automation — ${site.name}`,
  description:
    "Case study: a system that cuts the player cams on a Blackmagic ATEM to whoever the observer is following, so a player's reaction makes air with the play.",
});

// The footage lives on the project card; reading it from there keeps one source of truth.
const project = projects.find((candidate) => candidate.slug === "player-cam-automation");
if (!project) {
  throw new Error('Case study points at unknown project "player-cam-automation".');
}
const media = project.media;

const signalFlow = [
  {
    where: "OB1 · Observer PC",
    title: "The observer picks a player",
    body: "The main observer presses the key that follows a player in the spectator client, as they would on any show.",
  },
  {
    where: "Listener · JavaScript",
    title: "The key press is caught",
    body: "A listener on the OB1 PC catches every key press the observer makes.",
  },
  {
    where: "XML file · Game director PC",
    title: "The cams are written",
    body: "Based on the key, the game director PC rewrites the XML file that lists the ten player cams, so it names the cams to show.",
  },
  {
    where: "Blackmagic ATEM 2 M/E",
    title: "The cams go on air",
    body: "The ATEM's own control software reads the file and sends the change to the switcher.",
  },
];

const rebuild = [
  {
    title: "A manual override",
    body: "One key for the director or a tech operator to lock a pair on air, or take the automation out of the loop, without stopping it.",
  },
  {
    title: "A hold time",
    body: "A pair stays on air for a minimum time, so an observer flicking between players doesn't flicker the cams.",
  },
  {
    title: "Talking to the switcher directly",
    body: "Control the ATEM over its network protocol instead of through a file its control software reads, and confirm each change against the switcher's own state.",
  },
  {
    title: "An operator status view",
    body: "Listener alive, switcher connected, the last key and the pair on air: visible to the crew, never on air.",
  },
  {
    title: "A fallback that triggers itself",
    body: "If the listener goes quiet or the switcher drops, return to the timed rotation on its own instead of holding the last pair.",
  },
];
</script>

<template>
  <div class="mx-auto max-w-6xl px-6">
    <section class="py-16 lg:py-24">
      <NuxtLink
        to="/projects#graphics-tech"
        class="text-txt-muted hover:text-accent inline-flex items-center gap-1 font-mono text-xs tracking-[0.14em] uppercase transition-colors"
      >
        <span aria-hidden="true">←</span>
        All work
      </NuxtLink>

      <p class="text-accent mt-10 font-mono text-[11px] tracking-[0.14em] uppercase">
        Case study · {{ project.kicker }}
      </p>
      <h1
        class="font-display mt-4 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl"
      >
        Player-cam automation
      </h1>
      <p class="text-txt-secondary mt-6 max-w-3xl text-lg leading-relaxed">
        A system that cuts the player cams to whoever the observer is following, so viewers see a
        player's reaction at the moment the play happens. I designed and built it, and ran it live
        at ESS 25 on League of Legends and at Red Bull Home Ground on Valorant, on a Blackmagic ATEM
        2 M/E.
      </p>

      <dl class="mt-10 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
        <div>
          <dt class="text-txt-muted font-mono text-xs">Player cams</dt>
          <dd class="font-display mt-1 text-2xl font-semibold">10</dd>
        </div>
        <div>
          <dt class="text-txt-muted font-mono text-xs">On air at ESS 25</dt>
          <dd class="font-display mt-1 text-2xl font-semibold">~12 hours</dd>
        </div>
        <div>
          <dt class="text-txt-muted font-mono text-xs">Show days at ESS 25</dt>
          <dd class="font-display mt-1 text-2xl font-semibold">2</dd>
        </div>
        <div>
          <dt class="text-txt-muted font-mono text-xs">Stack</dt>
          <dd class="font-display mt-1 text-2xl font-semibold">JS + XML</dd>
        </div>
      </dl>
    </section>

    <BaseSection eyebrow="The problem" class="py-16">
      <div class="text-txt-secondary flex max-w-3xl flex-col gap-5 leading-relaxed">
        <p>
          In a League of Legends broadcast the observer follows the play, but the player cams
          usually run on their own: a fixed rotation that moves on every few seconds, whatever is
          happening in the game. The observer can be on a 1v1 in the top lane while the cams show
          the two supports.
        </p>
        <p>
          So the fight lands, and the reaction to it never makes air. Did the top laner smile? Did
          he mock his opponent, or trash-talk him? To me that made the hype feel off: the moment was
          on screen, but the people in it weren't.
        </p>
      </div>
    </BaseSection>

    <BaseSection eyebrow="How it works" class="py-16">
      <div class="text-txt-secondary flex max-w-3xl flex-col gap-5 leading-relaxed">
        <p>
          The observer already tells everyone where the story is, every time they press a key to
          follow a player. The cams only had to listen to that, without giving the observer a second
          job.
        </p>
      </div>

      <ol class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(step, index) in signalFlow"
          :key="step.where"
          class="border-hairline bg-surface rounded-2xl border p-5"
        >
          <p class="text-accent font-mono text-[11px] tracking-[0.14em] uppercase">
            {{ index + 1 }} · {{ step.where }}
          </p>
          <p class="font-display mt-3 font-semibold">{{ step.title }}</p>
          <p class="text-txt-secondary mt-2 text-sm leading-relaxed">{{ step.body }}</p>
        </li>
      </ol>

      <div class="text-txt-secondary mt-10 flex max-w-3xl flex-col gap-5 leading-relaxed">
        <p>
          The XML file lists the ten player cams as players 1 to 10, one team and then the other, so
          the two players in a lane sit five apart: top against top, jungle against jungle, mid
          against mid, bot against bot, support against support. When OB1 presses 1 to follow a top
          laner, the system puts players 1 and 6 on screen together: both top laners, as the fight
          happens.
        </p>
        <p>
          Valorant runs the same way with one cam instead of a pair: when OB1 presses 1, player 1's
          cam goes on air.
        </p>
        <p>
          It's plain JavaScript and an XML file, with no framework. I never measured the delay from
          the key press to the cut, and on air it wasn't visible: the cams changed with the
          observer's switch.
        </p>
      </div>
    </BaseSection>

    <BaseSection eyebrow="On air" class="py-16">
      <p class="text-txt-secondary max-w-3xl leading-relaxed">
        In both clips the game view is the observer's screen, and the player cams follow whichever
        player is being observed.
      </p>
      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        <ProjectMediaSlot
          v-for="(item, index) in media"
          :key="`player-cam-case-study-${index}`"
          :media="item"
        />
      </div>
    </BaseSection>

    <BaseSection eyebrow="When it breaks" class="py-16">
      <div class="text-txt-secondary flex max-w-3xl flex-col gap-5 leading-relaxed">
        <p>
          I built this early in my broadcast work, and I built it for the show going right. If the
          ATEM dropped, there were no player cams at all, and the fallback was a rotation of player
          stills. There was no manual override.
        </p>
        <p>
          It ran for both show days, but it relied on nothing going wrong. Knowing what I know now,
          this is what I'd add first:
        </p>
      </div>

      <ul class="mt-8 grid max-w-3xl gap-6">
        <li v-for="item in rebuild" :key="item.title" class="border-hairline border-l-2 ps-4">
          <p class="text-txt-primary font-medium">{{ item.title }}</p>
          <p class="text-txt-secondary mt-1 leading-relaxed">{{ item.body }}</p>
        </li>
      </ul>
    </BaseSection>

    <BaseSection class="border-hairline border-t py-16">
      <p class="text-txt-secondary max-w-2xl leading-relaxed">
        The core idea held: the observer already knows where the story is, so the cams should follow
        them.
      </p>
      <NuxtLink
        to="/projects#graphics-tech"
        class="text-txt-primary hover:text-accent mt-4 inline-flex items-center gap-1 font-medium transition-colors"
      >
        Back to all work
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </BaseSection>
  </div>
</template>
