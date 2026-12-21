import { AsyncLocalStorage } from 'async_hooks';

// The abort signal for the request being handled right now. The middleware
// stores its timeout signal here before running a handler, and the fetch
// wrapper in http.js reads it back, so when a request times out, the
// fetches it is still waiting on are cancelled instead of running on
// unseen. Only work done through that wrapper can see the signal; checks
// using DNS, raw sockets or the headless browser cannot, and are not
// cancelled by it.
export const requestSignal = new AsyncLocalStorage();
