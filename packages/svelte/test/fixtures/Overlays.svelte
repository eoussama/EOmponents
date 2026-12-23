<script lang="ts">
  import { Button, Dialog, Disclosure, Tab, TabList, TabPanel, Tabs, useTheme } from "../../src/lib/index.js";



  const { locked = false, onclose }: { locked?: boolean; onclose?: (value: string) => void } = $props();

  let open = $state(false);
  let expanded = $state(false);
  let index = $state(0);
  let extra = $state(false);
  const theme = useTheme();
</script>

<button onclick={() => (open = true)}>open</button>
<Dialog bind:open title="Delete?" color="red" {onclose}>
  Sure?
  {#snippet footer()}<Button onclick={() => (open = false)}>Cancel</Button>{/snippet}
</Dialog>

<Disclosure summary="More" color="violet" name="faq" bind:open={expanded}>Hidden</Disclosure>

<Tabs color="blue" bind:value={() => index, next => !locked && (index = next)}>
  <TabList aria-label="Sections">
    <Tab>One</Tab>
    <Tab disabled>Two</Tab>
    <Tab>Three</Tab>
    {#if extra}<Tab>Extra</Tab>{/if}
  </TabList>
  <TabPanel>First</TabPanel>
  <TabPanel>Second</TabPanel>
  <TabPanel>Third</TabPanel>
  {#if extra}<TabPanel>Bonus</TabPanel>{/if}
</Tabs>

<button onclick={() => (index = 2)}>jump</button>
<button onclick={() => (extra = true)}>add</button>
<button onclick={theme.toggle}>theme</button>
<output data-testid="state">{JSON.stringify({ open, expanded, index, theme: theme.theme, resolved: theme.resolved })}</output>
