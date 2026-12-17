/* Boot the game. Swap createLocalApi for createHttpApi or createBridgeApi when wiring it up. */
(function () {
  var params = new URLSearchParams(location.search);
  var api;

  if (params.get('api') === 'http') {
    api = window.Slots777Api.createHttpApi({
      baseUrl: params.get('base') || '/api/slots',
      getToken: function () { return window.SLOTS_TOKEN || ''; }
    });
  } else {
    api = window.Slots777Api.createLocalApi(1000);
  }

  window.game = window.Slots777.createSlotsGame({
    mount: document.getElementById('game'),
    api: api,
    sound: true,
    onEvent: function (event) {
      // The shell (native or parent page) hears about every balance change here.
      if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(event));
      else if (window.SlotsAndroid && window.SlotsAndroid.postMessage) window.SlotsAndroid.postMessage(JSON.stringify(event));
    }
  });
})();
