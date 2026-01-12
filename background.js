// Opera Extension Health Monitor (Opera-first MVP)
// Background service worker

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create('checkExtensions', { periodInMinutes: 3 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'checkExtensions') {
    checkExtensions();
  }
});

async function checkExtensions() {
  chrome.management.getAll(async (extensions) => {
    for (const ext of extensions) {
      if (!ext.id || ext.type !== 'extension') continue;

      const storeUrl = `https://addons.opera.com/en/extensions/details/${ext.id}/`;

      try {
        const res = await fetch(storeUrl, { method: 'HEAD' });
        if (res.status === 404) {
          notify(ext.name);
        }
      } catch (e) {
        // Network or CORS errors are ignored for MVP
      }
    }
  });
}

function notify(name) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icon.png',
    title: 'Extension removed from store',
    message: `${name} is no longer available in the Opera Add-ons Store.`
  });
}




