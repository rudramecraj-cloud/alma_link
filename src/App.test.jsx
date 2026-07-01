import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('theme toggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.classList.remove('dark');
  });

  it('starts in dark mode and toggles back to light mode', () => {
    render(<App />);

    const shell = document.querySelector('div.min-h-screen');
    expect(shell).not.toBeNull();
    expect(shell.className).toContain('bg-[#0F0F10]');

    fireEvent.click(screen.getByRole('button', { name: /toggle theme/i }));

    expect(document.body.classList.contains('dark')).toBe(false);
    expect(shell.className).toContain('bg-[#f7efe3]');
  });

  it('uses the dark-mode hero heading color by default', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 1, name: /stay connected with your/i });
    expect(heading.className).toContain('text-[#F3F0E8]');
  });
});
