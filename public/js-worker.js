// Web Worker for safe JavaScript execution
// Captures console.log/error and sends them back via postMessage

self.console = {
  log: function() {
    self.postMessage({ type: 'log', data: Array.from(arguments).map(String) })
  },
  error: function() {
    self.postMessage({ type: 'error', data: Array.from(arguments).map(String) })
  },
  warn: function() {
    self.postMessage({ type: 'warn', data: Array.from(arguments).map(String) })
  }
}

self.onmessage = function(e) {
  try {
    // eslint-disable-next-line no-eval
    eval(e.data)
  } catch (err) {
    self.postMessage({ type: 'error', data: [err instanceof Error ? err.message : String(err)] })
  }
}
