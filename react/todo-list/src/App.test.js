import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('adds and removes a todo', () => {
  render(<App />);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Walk' } });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  const item = screen.getByText('Walk');
  fireEvent.click(within(item).getByRole('button', { name: 'remove' }));
  expect(screen.queryByText('Walk')).not.toBeInTheDocument();
});
