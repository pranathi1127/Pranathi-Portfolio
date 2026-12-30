import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
      matches: query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute('open', '');
    };
  }
  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute('open');
    };
  }
});

beforeEach(() => {
  window.localStorage.clear();
});

test('renders hero heading and core sections', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /Poorna Pranathi Yarnagula/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/Core Engineered Projects/i)).toBeInTheDocument();
  expect(screen.getByText(/Education & Foundation/i)).toBeInTheDocument();
});

test('filters projects by category', () => {
  render(<App />);
  const mlFilter = screen.getByRole('button', { name: 'Machine Learning' });
  fireEvent.click(mlFilter);

  expect(mlFilter).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText(/Extinct Species Prediction System/i)).toBeInTheDocument();
  expect(screen.queryByText(/LearnLoop — Educational Web Platform/i)).not.toBeInTheDocument();
});

test('opens and closes project quick-view modal', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Preview Study Desk details/i }));
  const dialog = screen.getByRole('dialog');
  expect(dialog).toBeInTheDocument();
  expect(within(dialog).getByRole('link', { name: /Open Live Demo/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Close project preview/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('shows accessible inline errors on empty contact submit', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

  expect(screen.getByText(/Please enter your name\./i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter your email address\./i)).toBeInTheDocument();
  expect(screen.getByText(/Please write a short message before sending\./i)).toBeInTheDocument();
});

test('switches whole-site theme via swatch palette dots', () => {
  const { container } = render(<App />);
  const app = container.querySelector('.portfolio-app');
  expect(app).toHaveAttribute('data-theme', 'yellow');

  const violetDot = screen.getByRole('button', { name: /Set hero accent color to Electric Violet/i });
  fireEvent.click(violetDot);

  expect(violetDot).toHaveAttribute('aria-pressed', 'true');
  expect(app).toHaveAttribute('data-theme', 'violet');
  expect(window.localStorage.getItem('pranathi-portfolio-theme')).toBe('violet');
});

test('restores saved theme swatch on reload', () => {
  window.localStorage.setItem('pranathi-portfolio-theme', 'teal');
  const { container } = render(<App />);
  const app = container.querySelector('.portfolio-app');

  expect(app).toHaveAttribute('data-theme', 'teal');
  expect(
    screen.getByRole('button', { name: /Set hero accent color to Mint Teal/i })
  ).toHaveAttribute('aria-pressed', 'true');
});
