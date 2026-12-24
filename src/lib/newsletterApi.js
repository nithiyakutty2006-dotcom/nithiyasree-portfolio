const appsScriptUrl = import.meta.env.VITE_NEWSLETTER_API_URL?.trim() ?? '';
const requestTimeouts = {
  subscribe: 60000,
};

const isValidAppsScriptUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      url.hostname === 'script.google.com' &&
      /^\/macros\/s\/[^/]+\/exec\/?$/.test(url.pathname);
  } catch {
    return false;
  }
};

export const isNewsletterConfigured = isValidAppsScriptUrl(appsScriptUrl);

const isAppsScriptOrigin = (origin) => {
  if (origin === 'null') {
    return true;
  }

  try {
    const url = new URL(origin);
    return url.protocol === 'https:' && (
      url.hostname === 'script.google.com' ||
      url.hostname === 'script.googleusercontent.com' ||
      url.hostname.endsWith('.script.googleusercontent.com')
    );
  } catch {
    return false;
  }
};

const isFrameOrDescendant = (source, frame) => {
  let current = source;

  for (let depth = 0; current && depth < 16; depth += 1) {
    if (current === frame.contentWindow) {
      return true;
    }

    try {
      const parent = current.parent;
      if (parent === current) {
        return false;
      }
      current = parent;
    } catch {
      return false;
    }
  }

  return false;
};

export const callNewsletterApi = (payload) => {
  if (!isNewsletterConfigured) {
    return Promise.reject(new Error('Newsletter services are not configured with a valid Apps Script URL.'));
  }

  if (!window.crypto?.randomUUID) {
    return Promise.reject(new Error('This browser does not support secure newsletter requests.'));
  }

  return new Promise((resolve, reject) => {
    const nonce = window.crypto.randomUUID();
    const frameName = `newsletter-response-${nonce}`;
    const frame = document.createElement('iframe');
    const form = document.createElement('form');
    const payloadInput = document.createElement('input');
    const originInput = document.createElement('input');
    const nonceInput = document.createElement('input');
    let settled = false;
    let timeoutId;

    frame.name = frameName;
    frame.title = 'Newsletter request response';
    frame.hidden = true;
    form.method = 'POST';
    form.action = appsScriptUrl;
    form.target = frameName;
    form.hidden = true;
    payloadInput.type = 'hidden';
    payloadInput.name = 'payload';
    payloadInput.value = JSON.stringify({
      ...payload,
      _nonce: nonce,
      _origin: window.location.origin,
    });
    originInput.type = 'hidden';
    originInput.name = 'origin';
    originInput.value = window.location.origin;
    nonceInput.type = 'hidden';
    nonceInput.name = 'nonce';
    nonceInput.value = nonce;
    form.append(payloadInput, originInput, nonceInput);

    const cleanup = () => {
      window.removeEventListener('message', handleMessage);
      frame.removeEventListener('error', handleFrameError);
      window.clearTimeout(timeoutId);
      form.remove();
      frame.remove();
    };

    const finish = (callback, value) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      callback(value);
    };

    const handleMessage = (event) => {
      if (
        !isAppsScriptOrigin(event.origin) ||
        !isFrameOrDescendant(event.source, frame) ||
        event.data?.type !== 'portfolio-newsletter-response' ||
        event.data?.nonce !== nonce
      ) {
        return;
      }

      if (event.data.result?.ok === true) {
        finish(resolve, event.data.result);
      } else if (event.data.result?.ok === false) {
        finish(reject, new Error(event.data.result.error || 'The newsletter request could not be completed.'));
      } else {
        finish(reject, new Error('The Apps Script response was incomplete. Please try again.'));
      }
    };

    const handleFrameError = () => {
      finish(reject, new Error('The newsletter service could not be reached. Please try again.'));
    };

    window.addEventListener('message', handleMessage);
    frame.addEventListener('error', handleFrameError);
    timeoutId = window.setTimeout(() => {
      finish(reject, new Error('The newsletter service did not respond in time. Please try again.'));
    }, requestTimeouts[payload.action] || 240000);

    try {
      document.body.append(frame, form);
      form.submit();
    } catch (error) {
      finish(reject, error instanceof Error ? error : new Error('The newsletter request could not be sent.'));
    }
  });
};
