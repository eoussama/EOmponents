<script lang="ts">
  import { Checkbox, Field, Radio, Range, Select, Switch } from "../../src/lib/index.js";



  let email = $state("a");
  let country = $state("jp");
  let remember = $state(true);
  let mixed = $state(true);
  let plan = $state("free");
  let wifi = $state(false);
  let volume = $state(20);
  let fruit = $state("fig");
</script>

<Field label="Email" hint="We never share it." type="email" color="blue" bind:value={email} />
<Field label="Name" hint="hint" error="Required" />
<Field label="Bio" as="textarea" rows={4} />
<Field label="Country" as="select" bind:value={country}>
  <option value="ma">Morocco</option>
  <option value="jp">Japan</option>
</Field>

<Checkbox color="blue" size="lg" name="remember" bind:checked={remember} bind:indeterminate={mixed}>Remember me</Checkbox>
<Radio name="plan" value="free" bind:group={plan}>Free</Radio>
<Radio name="plan" value="pro" bind:group={plan} color="orange">Pro</Radio>
<Switch color="green" bind:checked={wifi}>Wi-Fi</Switch>
<Range aria-label="Volume" min={0} max={200} bind:value={volume} />
<Select aria-label="Fruit" size="sm" block bind:value={fruit}>
  <option value="banana">Banana</option>
  <option value="fig">Fig</option>
</Select>

<button onclick={() => (volume = 150)}>loud</button>
<button onclick={() => (mixed = false)}>settle</button>
<output data-testid="state">{JSON.stringify({ email, country, remember, plan, wifi, volume, fruit })}</output>
