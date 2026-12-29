import { lazy, onMount } from 'solid-js';
import { Router, Route } from "@solidjs/router";
import './App.css';
import { runAtStart } from './functions/atstart';

import Body from './pages/Body';
import Layout from './components/Layout';

function App() {

  onMount(() => {
    runAtStart();
  });

  const Config = lazy(() => import("./pages/Config"));
  const History = lazy(() => import("./pages/History"));
  const HostPage = lazy(() => import("./pages/HostPage"));

  return (
    <Router root={Layout}>
      <Route path="/" component={Body}/>
      <Route path="/config" component={Config}/>
      <Route path="/history" component={History}/>
      <Route path="/host/:id" component={HostPage}/>
    </Router>
  )
}

export default App
