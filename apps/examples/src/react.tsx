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
} from "@eoussama/eomponents-react";

import { useState } from "react";
import { createRoot } from "react-dom/client";
import "@eoussama/eomponents/css";



function App() {
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [volume, setVolume] = useState(40);
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <main className="eo-container eo-stack eo-p-4">
      <h1>React</h1>

      <Field id="name" label="Name" color="blue" value={name} onChange={event => setName(event.target.value)} />
      <Checkbox id="agree" color="green" checked={agree} onChange={event => setAgree(event.target.checked)}>
        I agree
      </Checkbox>
      <Range id="volume" color="blue" aria-label="Volume" value={volume} onChange={event => setVolume(Number(event.target.value))} />

      <Tabs color="violet" value={tab} onChange={setTab}>
        <TabList aria-label="Sections">
          <Tab>One</Tab>
          <Tab>Two</Tab>
          <Tab>Three</Tab>
        </TabList>
        <TabPanel>First</TabPanel>
        <TabPanel>Second</TabPanel>
        <TabPanel>Third</TabPanel>
      </Tabs>

      <div className="eo-cluster">
        <Button id="open" color="red" onClick={() => setOpen(true)}>
          Open dialog
        </Button>
        <Button id="theme" onClick={toggle}>
          Toggle theme
        </Button>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete project?"
        color="red"
        dismissOnBackdrop
        footer={(
          <Button id="cancel" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        )}
      >
        This cannot be undone.
      </Dialog>

      <output id="state">{JSON.stringify({ name, agree, volume, tab, open, theme })}</output>
    </main>
  );
}

createRoot(document.getElementById("app")!).render(<App />);
