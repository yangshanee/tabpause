if (typeof importScripts === "function") {
  importScripts("rules.js");
  importScripts("controller.js");
}

const WATCHED_HOSTS = [
  "linux.do",
];

const DEBUG = false;
const extensionApi = globalThis.browser || globalThis.chrome;

const controller = discourseAutoDiscardController.createDiscardController({
  chromeApi: extensionApi,
  watchedHosts: WATCHED_HOSTS,
  debug: DEBUG,
});

extensionApi.tabs.onCreated.addListener(controller.handleCreated);
extensionApi.tabs.onUpdated.addListener(controller.handleUpdated);
extensionApi.webNavigation.onCommitted.addListener(controller.handleCommitted);
