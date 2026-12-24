<script module lang="ts">
  import { Tab, TabList, TabPanel } from "../../src/lib/index.js";



  export { actions, footer, option, options, panels, tabs, text, title };
</script>

{#snippet text()}Text{/snippet}
{#snippet title()}Title{/snippet}

{#snippet footer()}Footer{/snippet}
{#snippet actions()}Actions{/snippet}
{#snippet option()}<option>Text</option>{/snippet}
{#snippet options()}<option>Fig</option><option>Date</option>{/snippet}

{#snippet tabs()}
  <TabList><Tab>Text</Tab></TabList>
  <TabPanel>Text</TabPanel>
{/snippet}


{#snippet panels()}
  <TabList><Tab>One</Tab><Tab>Two</Tab></TabList>
  <TabPanel>First</TabPanel>
  <TabPanel>Second</TabPanel>
{/snippet}
