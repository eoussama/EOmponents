<script lang="ts">
  import {
    Button,
    Checkbox,
    Dialog,
    Field,
    Range,
    Tab,
    TabList,
    TabPanel,
    Tabs,
    useTheme,
  } from "@eoussama/eomponents-svelte";



  let name = $state("");
  let agree = $state(false);
  let volume = $state(40);
  let tab = $state(0);
  let open = $state(false);
  const theme = useTheme();
</script>

<main class="eo-container eo-stack eo-p-4">
  <h1>Svelte</h1>

  <Field id="name" label="Name" color="blue" bind:value={name} />
  <Checkbox id="agree" color="green" bind:checked={agree}>I agree</Checkbox>
  <Range id="volume" color="blue" aria-label="Volume" bind:value={volume} />

  <Tabs color="violet" bind:value={tab}>
    <TabList aria-label="Sections">
      <Tab>One</Tab>
      <Tab>Two</Tab>
      <Tab>Three</Tab>
    </TabList>
    <TabPanel>First</TabPanel>
    <TabPanel>Second</TabPanel>
    <TabPanel>Third</TabPanel>
  </Tabs>

  <div class="eo-cluster">
    <Button id="open" color="red" onclick={() => (open = true)}>Open dialog</Button>
    <Button id="theme" onclick={theme.toggle}>Toggle theme</Button>
  </div>

  <Dialog bind:open title="Delete project?" color="red" dismissOnBackdrop>
    This cannot be undone.
    {#snippet footer()}
      <Button id="cancel" variant="ghost" onclick={() => (open = false)}>Cancel</Button>
    {/snippet}
  </Dialog>

  <output id="state">{JSON.stringify({ name, agree, volume, tab, open, theme: theme.theme })}</output>
</main>
