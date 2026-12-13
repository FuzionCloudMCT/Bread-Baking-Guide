import { FAVORITES_KEY, favoriteBreads, readComments, writeComments, type FavoriteComment } from './favorites-storage';

const form = document.querySelector<HTMLFormElement>('#favorite-form');
const fields = document.querySelector<HTMLFieldSetElement>('#favorite-fields');
const name = document.querySelector<HTMLInputElement>('#baker-name');
const bread = document.querySelector<HTMLSelectElement>('#favorite-bread');
const message = document.querySelector<HTMLTextAreaElement>('#favorite-message');
const list = document.querySelector<HTMLUListElement>('#favorite-comments');
const count = document.querySelector<HTMLElement>('#comment-count');
const empty = document.querySelector<HTMLElement>('#comments-empty');
const errorNotice = document.querySelector<HTMLElement>('#comments-error');
const status = document.querySelector<HTMLElement>('#comments-status');
const reset = document.querySelector<HTMLButtonElement>('#clear-comments');
const retry = document.querySelector<HTMLButtonElement>('#retry-comments');

if (!form || !fields || !name || !bread || !message || !list || !count || !empty || !errorNotice || !status || !reset || !retry) {
  throw new Error('The favorites board is missing required elements.');
}

const showError = (context: string, error: unknown) => {
  console.error(context, error);
  const reason = error instanceof Error ? error.message : 'The browser did not provide an error description.';
  errorNotice.textContent = `${context} ${reason}`;
  errorNotice.hidden = false;
  status.textContent = '';
};

const render = (comments: FavoriteComment[]) => {
  const fragment = document.createDocumentFragment();
  for (const comment of comments) {
    const item = document.createElement('li');
    item.className = 'favorite-comment';
    const heading = document.createElement('h3');
    heading.textContent = `${comment.name} loves ${comment.bread}`;
    const time = document.createElement('time');
    time.dateTime = comment.createdAt;
    time.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(comment.createdAt));
    const text = document.createElement('p');
    text.className = 'comment-message';
    text.textContent = comment.message;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-comment';
    remove.dataset.commentId = comment.id;
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${comment.name}'s comment about ${comment.bread}`);
    item.append(heading, time, text, remove);
    fragment.append(item);
  }
  list.replaceChildren(fragment);
  count.textContent = `${comments.length} ${comments.length === 1 ? 'comment' : 'comments'} on this browser`;
  empty.hidden = comments.length !== 0;
  reset.hidden = comments.length === 0;
};

const load = () => {
  try {
    const comments = readComments(window.localStorage);
    render(comments);
    fields.disabled = false;
    errorNotice.hidden = true;
    retry.hidden = true;
    return true;
  } catch (error) {
    fields.disabled = true;
    empty.hidden = true;
    reset.hidden = false;
    retry.hidden = false;
    showError('We could not load comments. Existing saved data has not been changed.', error);
    return false;
  }
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  name.setCustomValidity(name.value.trim() ? '' : 'Please enter a name or nickname.');
  message.setCustomValidity(message.value.trim().length >= 3 ? '' : 'Please write at least 3 non-space characters.');
  if (!form.reportValidity() || fields.disabled) return;
  try {
    const comments = readComments(window.localStorage);
    const selectedBread = favoriteBreads.find((choice) => choice === bread.value);
    if (!selectedBread) throw new Error('Please choose one of the listed breads.');
    const newComment: FavoriteComment = {
      id: crypto.randomUUID(),
      name: name.value.trim(),
      bread: selectedBread,
      message: message.value.trim(),
      createdAt: new Date().toISOString(),
    };
    const updated = [newComment, ...comments];
    writeComments(window.localStorage, updated);
    render(updated);
    form.reset();
    errorNotice.hidden = true;
    status.textContent = 'Your comment is saved on this browser. It is not published to other visitors.';
  } catch (error) {
    showError('Your comment was not saved. Your draft is still in the form.', error);
  }
});

name.addEventListener('input', () => name.setCustomValidity(''));
message.addEventListener('input', () => message.setCustomValidity(''));

list.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const id = event.target.dataset.commentId;
  if (!id) return;
  try {
    const comments = readComments(window.localStorage);
    const updated = comments.filter((comment) => comment.id !== id);
    writeComments(window.localStorage, updated);
    render(updated);
    errorNotice.hidden = true;
    status.textContent = 'Comment removed from this browser.';
    count.focus();
  } catch (error) {
    showError('The comment could not be removed.', error);
  }
});

reset.addEventListener('click', () => {
  if (!window.confirm('Delete all Bread Table comments saved on this browser? This cannot be undone.')) return;
  try {
    window.localStorage.removeItem(FAVORITES_KEY);
    if (load()) status.textContent = 'Comments cleared from this browser.';
  } catch (error) {
    showError('Saved comments could not be cleared.', error);
  }
});

retry.addEventListener('click', load);
window.addEventListener('storage', (event) => {
  if (event.key === FAVORITES_KEY || event.key === null) load();
});
load();
