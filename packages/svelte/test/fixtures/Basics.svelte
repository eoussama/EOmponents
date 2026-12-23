<script lang="ts">
  import { Alert, Button, Card, Cig, Landleg, Piano, Progress, Spinner } from "../../src/lib/index.js";



  const { onclick, loading = true, level }: { onclick?: () => void; loading?: boolean; level?: 2 } = $props();
</script>

<Button color="blue" size="lg" variant="invert" class="mine" {onclick}>Save</Button>
<Button color="#0d9488" {loading} style="margin: 4px" data-testid="custom" {onclick}>Go</Button>

<Piano color="blue" vertical aria-label="Zoom">
  <Button>+</Button>
  <Button color="red">−</Button>
</Piano>

<Alert color="danger" title="Failed" role="alert">Try again.</Alert>

<Card color="blue" title="Title" {level} data-testid="card">
  Body
  {#snippet footer()}Footer{/snippet}
</Card>

<Landleg color="dark" gradient="radial" size="sm" title="Hello" {level} subtitle="World">
  {#snippet actions()}<Button>Start</Button>{/snippet}
</Landleg>

<Cig color="green" round>new</Cig>
<Progress color="green" value={3} max={10} aria-label="Upload" />
<Spinner size="lg" />
