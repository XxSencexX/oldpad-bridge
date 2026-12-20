(function () {
  'use strict';
  function text(id, value, className) { var el = document.getElementById(id); el.innerHTML = value; el.className = 'status' + (className ? ' ' + className : ''); }
  function safariVersion(ua) { var match = ua.match(/Version\/(\d+)(?:\.(\d+))?/i); return match ? parseFloat(match[1] + '.' + (match[2] || '0')) : null; }
  function iosVersion(ua) { var match = ua.match(/(?:OS|iPhone OS)\s(\d+)[._](\d+)/i); return match ? match[1] + '.' + match[2] : null; }
  function deviceName(ua) { if (/iPad/i.test(ua)) return 'iPad'; if (/iPhone/i.test(ua)) return 'iPhone'; if (/iPod/i.test(ua)) return 'iPod touch'; return 'Unknown device'; }
  function check() {
    var ua = navigator.userAgent || ''; var safari = safariVersion(ua); var ios = iosVersion(ua); var mobile = /Mobile|iPad|iPhone|iPod/i.test(ua); var js = typeof JSON !== 'undefined';
    var safariLabel = safari ? 'Safari ' + safari.toFixed(1) : 'Safari version unavailable';
    var summary = deviceName(ua) + (ios ? ' · iOS/iPadOS ' + ios : '') + ' · ' + safariLabel;
    document.getElementById('device-summary').innerHTML = summary;
    var discordOk = safari !== null && safari >= 15.4 && !/Mobile/i.test(ua);
    text('youtube-status', js ? 'Likely available via mobile web' : 'JavaScript is unavailable', js ? 'ok' : 'blocked');
    text('discord-status', discordOk ? 'Meets the stated browser minimum' : 'Not supported by current Discord requirements', discordOk ? 'ok' : 'blocked');
    text('safari-status', ios ? 'Safari comes from iOS/iPadOS ' + ios : 'Use Settings to check for an OS update', ios ? 'ok' : 'limited');
    var report = ['OldPad Bridge local report', 'Device: ' + deviceName(ua), 'OS: ' + (ios || 'not detected'), 'Safari: ' + safariLabel, 'Mobile browser: ' + (mobile ? 'yes' : 'no'), 'JavaScript: ' + (js ? 'available' : 'unavailable'), '', 'YouTube: ' + (js ? 'mobile web may work' : 'JavaScript required'), 'Discord: ' + (discordOk ? 'browser minimum appears satisfied' : 'not supported by current requirements'), '', 'No data was sent anywhere.'];
    document.getElementById('report').innerHTML = report.join('\n');
  }
  document.getElementById('refresh').onclick = check;
  document.getElementById('copy').onclick = function () { var value = document.getElementById('report').innerHTML; if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(value); this.innerHTML = 'Copied'; } else { window.prompt('Copy this report:', value); } };
  check();
}());
