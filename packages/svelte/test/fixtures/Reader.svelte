<script lang="ts">
  import { useTheme } from "../../src/lib/index.js";



  const { name }: { name: "theme" | "resolved" } = $props();

  const theme = useTheme();
</script>

<output>{theme[name]}</output>
