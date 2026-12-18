<script lang="ts">
  import { T, useTask } from '@threlte/core'
  import { OrbitControls } from '@threlte/extras'
  import { Spring } from 'svelte/motion'
  import type { Group } from 'three'
	import type { GameState } from './GameState.svelte';

  let { level, army1, army2 }: { level?: Group, army1: GameState.Operator, army2: GameState.Operator} = $props()

  const scale = new Spring(1)

  let rotation = $state(0)
  useTask((delta) => {
    rotation += delta
  })
</script>

<T.PerspectiveCamera
  makeDefault
  position={[10, 10, 10]}
  oncreate={(ref: any) => {
    ref.lookAt(0, 1, 0)
  }}
>
  <OrbitControls/>
</T.PerspectiveCamera>

<T.AmbientLight intensity={0.6} />
<T.DirectionalLight position={[0, 10, 10]} />

{#if level}
  <T is={level} />
{/if}

{#each army1 as op}
  <T is={op?.model} />
{/each}

{#each army2 as op}
  <T is={op?.model} />
{/each}
