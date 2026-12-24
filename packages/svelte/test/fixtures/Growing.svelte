<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "../../src/lib/index.js";



  const { names, value, onchange }: { names: string[]; value: number; onchange: (index: number) => void } = $props();
</script>

<Tabs {value} {onchange}>
  <TabList>
    {#each names as name (name)}<Tab>{name}</Tab>{/each}
  </TabList>
  {#each names as name (name)}<TabPanel>{name}</TabPanel>{/each}
</Tabs>
