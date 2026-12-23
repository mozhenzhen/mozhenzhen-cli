// No live verification or network access in these tests.
const responses = {
  'verification-models': {items: [{model_code: 'example'}]},
  'verification-jobs': {items: [{id: 1}]},
  'verification-jobs/status': {items: [{id: 1, state: 'succeeded'}]},
};
global.fetch = async url => {
  const path = new URL(url).pathname.split('/api/mzz/')[1];
  console.error('REQUEST', path);
  if (!responses[path]) throw new Error('Unexpected request');
  return {ok: true, text: async () => JSON.stringify(responses[path])};
};
